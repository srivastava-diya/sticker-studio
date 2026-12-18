import { DEFS } from '../data/packs.js';
import { peelView } from '../hooks/usePeel.js';

const FINISHES = ['matte', 'glitter'];

// The open sticker sheet over a blurred background. Each sticker can be peeled by dragging any
// edge or corner: the lifted part folds back showing the cream backing, with its own shadow.
export default function StickerSheet({ pack, theme, closing, peeledK, finish, onFinish, objLower, peel, peelApi, onClose }) {
  const fg = (pack.id === 'y2k' || theme.dark) ? '#eef0f8' : (pack.id === 'baddie' ? '#2a1a1e' : theme.fg);
  const glitter = finish === 'glitter';
  return (
    <div className={closing ? 'veil closing' : 'veil'} style={{ position: 'absolute', inset: 0, zIndex: 50, background: 'rgba(247,241,230,.45)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <button aria-label="Close sticker sheet" onClick={onClose} style={{ position: 'absolute', inset: 0, border: 0, background: 'transparent', cursor: 'default' }}></button>
      <div role="dialog" aria-label={theme.title + ' sticker sheet'} className="sheetin" style={{ position: 'relative', width: '1080px', maxHeight: '780px', boxSizing: 'border-box', padding: '28px 34px 30px', borderRadius: '22px', background: theme.paper, boxShadow: '0 30px 60px rgba(60,40,20,.28), 0 2px 0 rgba(255,255,255,.6) inset', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <h2 style={{ margin: 0, fontFamily: theme.font, fontWeight: 400, fontSize: '40px', lineHeight: 1.2, color: fg }}>{theme.title}</h2>
          <span style={{ fontSize: '11px', letterSpacing: '1px', color: fg, opacity: 0.7 }}>{pack.kinds.length + ' stickers'}</span>
          <div role="group" aria-label="Sticker finish" style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
            {FINISHES.map((fn) => {
              const on = fn === finish;
              return (
                <button key={fn} className="mini" onClick={() => onFinish(fn)} aria-pressed={on ? 'true' : 'false'} style={{ padding: '0 12px', background: on ? '#3a2e24' : 'rgba(255,255,255,.7)', color: on ? '#fffdf8' : '#3a2e24' }}>{fn}</button>
              );
            })}
          </div>
          <button className="closex" onClick={onClose} aria-label="Close sticker sheet" style={{ width: '36px', height: '36px', borderRadius: '50%', border: 0, background: 'rgba(255,255,255,.75)', color: '#3a2e24', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
          </button>
        </div>
        <p style={{ margin: 0, fontSize: '11px', letterSpacing: '.6px', color: fg, opacity: 0.75 }}>tap to peel, or grab any edge or corner and pull it off like a real sticker · then stick it on the {objLower}</p>
        <div className="sheetscroll" style={{ overflowY: 'auto', margin: '0 -8px', padding: '0 8px 4px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '12px 10px' }}>
            {pack.kinds.map((k) => {
              const d = DEFS[k];
              const mask = 'url(' + d.src + ')';
              const isPeel = !!peel && peel.k === k;
              const v = peelView(peel, k);
              const stuck = Math.round((184 - v.xf) * 10) / 10;
              return (
                <button key={k} className="sheetpick" onClick={(e) => peelApi.key(e, k)} onPointerDown={(e) => peelApi.down(e, k)} onPointerMove={(e) => peelApi.move(e, k)} onPointerUp={(e) => peelApi.up(e, k)} onPointerCancel={(e) => peelApi.up(e, k)} aria-label={'Peel the ' + d.name.toLowerCase() + ' sticker'} style={{ color: fg, touchAction: 'none' }}>
                  <span className="pbox" style={{ position: 'relative', display: 'block', width: '130px', height: '130px' }}>
                    {!isPeel && (
                      <>
                        <img src={d.src} alt="" draggable="false" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 2px 2px rgba(40,25,15,.25))', pointerEvents: 'none', opacity: peeledK === k ? 0.14 : 1, transition: 'opacity .25s ease' }} />
                        {glitter && <span className="glit" style={{ WebkitMaskImage: mask, maskImage: mask }}></span>}
                      </>
                    )}
                    {isPeel && (
                      <span aria-hidden="true" style={{ position: 'absolute', left: '-27px', top: '-27px', width: '184px', height: '184px', transform: `rotate(${v.th}deg)`, pointerEvents: 'none' }}>
                        <span style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${stuck}px 0 0)`, filter: 'drop-shadow(0 2px 2px rgba(40,25,15,.22))' }}>
                          <img src={d.src} alt="" style={{ position: 'absolute', left: '27px', top: '27px', width: '130px', height: '130px', objectFit: 'contain', transform: `rotate(${-v.th}deg)` }} />
                        </span>
                        <span style={{ position: 'absolute', inset: 0, transformOrigin: `${v.xf}px 50%`, transform: 'scaleX(-1)', filter: 'drop-shadow(0 5px 6px rgba(40,25,15,.38))' }}>
                          <span style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${v.xf}px)` }}>
                            <span style={{ position: 'absolute', left: '27px', top: '27px', width: '130px', height: '130px', transform: `rotate(${-v.th}deg)`, background: `linear-gradient(${v.th + 90}deg, #fffdf8 0%, #f1ebe1 55%, #d9d0c2 100%)`, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center' }}></span>
                          </span>
                        </span>
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// The peeled sticker following the cursor until it is stuck on the object (or put back).
export function CarriedSticker({ kind, glitter, gx, gy, size, objLower, onMove, onDrop }) {
  const d = DEFS[kind];
  const mask = 'url(' + d.src + ')';
  const gsz = Math.round(size * 1.15);
  return (
    <div className="carry" onPointerMove={onMove} onClick={onDrop} aria-label="Click on the object to stick your sticker" role="button">
      <div style={{ position: 'absolute', top: '18px', left: '50%', transform: 'translateX(-50%)', background: '#3a2e24', color: '#fffdf8', fontSize: '11px', letterSpacing: '1px', padding: '9px 16px', borderRadius: '20px', boxShadow: '0 6px 16px rgba(0,0,0,.2)', pointerEvents: 'none' }}>click on the {objLower} to stick it · click outside to put it back</div>
      <div className="ghost" style={{ position: 'absolute', left: gx + 'px', top: gy + 'px', width: gsz + 'px', height: gsz + 'px', transform: 'translate(-50%,-50%) rotate(-8deg)', pointerEvents: 'none', filter: 'drop-shadow(0 0.6px 0 rgba(60,40,20,.22)) drop-shadow(0 16px 14px rgba(40,25,15,.35))' }}>
        <img src={d.src} alt="" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }} />
        {glitter && <span className="glit" style={{ WebkitMaskImage: mask, maskImage: mask }}></span>}
      </div>
    </div>
  );
}
