import { useEffect, useRef } from 'react';
import { DEFS } from '../data/packs.js';

// The stickers are die-cut images with the white border baked in; this is just a thin edge shadow.
const EDGE = 'drop-shadow(0 0.6px 0 rgba(60,40,20,.22))';

// Resize handles sit on the corners of the dashed box (outline 2px at a 6px offset, so its
// middle is 7px outside the sticker). [x, y, cursor]; the cursor is for the unrotated box.
const CORNERS = [['-7px', '-7px', 'nwse-resize'], ['calc(100% + 7px)', '-7px', 'nesw-resize'], ['calc(100% + 7px)', 'calc(100% + 7px)', 'nwse-resize'], ['-7px', 'calc(100% + 7px)', 'nesw-resize']];

// One sticker placed on the object: drag to move, rotate handle when selected, glitter finish.
export default function Sticker({ p, size, isSel, lifted, rotating, resizing, h }) {
  const d = DEFS[p.kind];
  const sc = (p.s || 1) * (lifted ? 1.1 : 1);
  const mask = 'url(' + d.src + ')';
  const w = d.r >= 1 ? size : Math.round(size * d.r);
  const ht = d.r >= 1 ? Math.round(size / d.r) : size;
  // Wheel / pinch resize needs a non-passive listener so it can stop the page scrolling or zooming.
  const btn = useRef(null);
  const live = useRef(null);
  live.current = { h: h, p: p };
  useEffect(() => {
    const el = btn.current;
    if (!isSel || !el) { return undefined; }
    const onWheel = (e) => live.current.h.wheel(e, live.current.p);
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [isSel]);
  return (
    <button
      ref={btn}
      className="stk"
      aria-label={d.name + ' sticker. Drag to move, tap to select, double-click to remove.'}
      onPointerDown={(e) => h.down(e, p)}
      onPointerMove={(e) => h.move(e, p)}
      onPointerUp={h.up}
      onPointerCancel={h.up}
      onDoubleClick={() => h.remove(p)}
      style={{
        left: p.x + '%',
        top: p.y + '%',
        width: w + 'px',
        height: ht + 'px',
        zIndex: p.z,
        transform: `translate(-50%,-50%) rotate(${p.rot}deg) scale(${p.flip ? -sc : sc}, ${sc})`,
        filter: EDGE + (lifted || resizing ? ' drop-shadow(0 12px 12px rgba(60,40,20,.3))' : ' drop-shadow(0 2px 3px rgba(60,40,20,.3))'),
        transition: rotating || resizing ? 'none' : 'transform .14s ease, filter .14s ease',
        outline: isSel ? '2px dashed rgba(58,46,36,.55)' : '0 solid transparent',
        outlineOffset: '6px',
      }}
    >
      <img src={d.src} alt="" draggable="false" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} />
      {isSel && (
        <>
          <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '-30px', width: '1.5px', height: '22px', marginLeft: '-.75px', background: 'rgba(58,46,36,.55)', pointerEvents: 'none' }}></span>
          <span className="rot" aria-hidden="true" onPointerDown={(e) => h.rotDown(e, p)} onPointerMove={(e) => h.rotMove(e, p)} onPointerUp={h.rotUp} onPointerCancel={h.rotUp}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3a2e24" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg>
          </span>
          {CORNERS.map(([x, y, cur]) => (
            <span
              key={x + y}
              className="rsz nocap"
              aria-hidden="true"
              onPointerDown={(e) => h.rszDown(e, p)}
              onPointerMove={(e) => h.rszMove(e, p)}
              onPointerUp={h.rszUp}
              onPointerCancel={h.rszUp}
              onDoubleClick={(e) => e.stopPropagation()}
              style={{ left: x, top: y, cursor: cur, transform: `translate(-50%,-50%) scale(${1 / sc})` }}
            ></span>
          ))}
        </>
      )}
      {(p.finish || 'matte') === 'glitter' && <span className="glit" style={{ WebkitMaskImage: mask, maskImage: mask }}></span>}
    </button>
  );
}
