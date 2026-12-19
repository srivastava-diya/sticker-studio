import { useLayoutEffect, useRef, useState } from 'react';
import { DEFS } from '../data/packs.js';
import { peelView } from '../hooks/usePeel.js';

const FINISHES = ['matte', 'glitter'];

// The open sticker sheet over a blurred background. Each sticker can be peeled by dragging any
// edge or corner: the lifted part folds back showing the cream backing, with its own shadow.
// variant: desktop (1080 px, 6 columns), tablet (764 px, 5 columns) or phone (bottom sheet with a
// grab handle, 3 columns, peel boxes zoomed by pickZoom; the peel maths measure the real box size).
const LOOK = {
  desktop: { dialog: { width: '1080px', maxHeight: '780px', padding: '28px 34px 30px', borderRadius: '22px' }, title: 40, cols: 6, gap: '12px 10px' },
  tablet: { dialog: { width: '764px', maxHeight: 'min(1060px, calc(100% - 48px))', padding: '26px 28px 28px', borderRadius: '24px' }, title: 36, cols: 5, gap: '12px 10px' },
  phone: { dialog: { width: '100%', height: '88%', padding: '10px 14px calc(18px + env(safe-area-inset-bottom))', borderRadius: '26px 26px 0 0' }, title: 28, cols: 3, gap: '6px 4px' },
};

export default function StickerSheet({ variant = 'desktop', pickZoom = 1, pack, theme, closing, peeledK, finish, onFinish, objLower, peel, peelApi, onClose }) {
  const fg = (pack.id === 'y2k' || theme.dark) ? '#eef0f8' : (pack.id === 'baddie' ? '#2a1a1e' : theme.fg);
  const glitter = finish === 'glitter';
  const look = LOOK[variant];
  const touch = variant !== 'desktop';
  const phoneLook = variant === 'phone';
  // Touch screens. A sheet that fits never scrolls, so any drag on a sticker peels it. On a sheet
  // too long to fit, the middle of each sticker lets the browser scroll natively (touch-action
  // pan-y; it sends pointercancel when it takes over) and only a sideways drag peels; the top and
  // bottom edge strips (.pedge, touch-action none) always peel. The header and the bare parts of
  // the sheet block native panning, so drags there are scrolled here, with a flick.
  const scroller = useRef(null);
  const dialog = useRef(null);
  const drag = useRef(null);
  const pending = useRef(null);
  const fling = useRef(0);
  const [overflow, setOverflow] = useState(false);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!touch || !el) { return undefined; }
    const read = () => setOverflow(el.scrollHeight > el.clientHeight + 1);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    if (el.firstElementChild) { ro.observe(el.firstElementChild); }
    return () => ro.disconnect();
  }, [touch, pack.id]);
  const stopFling = () => { cancelAnimationFrame(fling.current); fling.current = 0; };
  const startScroll = (id, y) => {
    stopFling();
    drag.current = { id: id, y: y, top: scroller.current.scrollTop, ly: y, lt: performance.now(), v: 0 };
    if (dialog.current && dialog.current.setPointerCapture) { dialog.current.setPointerCapture(id); }
  };
  const onSheetDown = (e) => {
    stopFling();
    if (!touch || e.pointerType === 'mouse' || !scroller.current || e.target.closest('button, .sheetscroll')) { return; }
    startScroll(e.pointerId, e.clientY);
  };
  const onPickDown = (e, k) => {
    if (!touch || e.pointerType === 'mouse') { peelApi.down(e, k, !touch); return; }
    stopFling();
    if (!overflow || e.target.closest('.pedge')) { peelApi.down(e, k, false); return; }
    // Middle of a sticker on a long sheet: the browser scrolls a vertical swipe (pointercancel);
    // a sideways drag peels.
    pending.current = { k: k, el: e.currentTarget, id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  const onPickMove = (e, k) => {
    const p = pending.current;
    if (p && p.id === e.pointerId) {
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      if (Math.hypot(dx, dy) < 8) { return; }
      pending.current = null;
      if (Math.abs(dy) > Math.abs(dx)) { return; }
      if (p.el.setPointerCapture) { p.el.setPointerCapture(p.id); }
      peelApi.down({ currentTarget: p.el, clientX: p.x, clientY: p.y, pointerId: p.id, preventDefault: () => {} }, p.k, false);
    }
    peelApi.move(e, k);
  };
  const onPickUp = (e, k) => {
    if (pending.current && pending.current.id === e.pointerId) { pending.current = null; }
    peelApi.up(e, k);
  };
  const onSheetMove = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) { return; }
    scroller.current.scrollTop = d.top - (e.clientY - d.y);
    const now = performance.now();
    const dt = now - d.lt;
    if (dt > 0) { d.v = 0.8 * ((e.clientY - d.ly) / dt) + 0.2 * d.v; }
    d.ly = e.clientY;
    d.lt = now;
  };
  const onSheetUp = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) { return; }
    drag.current = null;
    let v = performance.now() - d.lt > 80 ? 0 : d.v;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || Math.abs(v) < 0.1) { return; }
    let last = performance.now();
    const step = (t) => {
      const sc = scroller.current;
      if (!sc) { return; }
      const dt = Math.min(32, t - last);
      last = t;
      sc.scrollTop -= v * dt;
      v *= Math.pow(0.995, dt);
      fling.current = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    fling.current = requestAnimationFrame(step);
  };
  // Header pieces, shared by the phone (two rows) and tablet / desktop (one row) headers.
  const countLabel = <span style={{ fontSize: '11px', letterSpacing: '1px', color: fg, opacity: 0.7, whiteSpace: phoneLook ? 'nowrap' : undefined }}>{pack.kinds.length + ' stickers'}</span>;
  const finishGroup = (
    <div role="group" aria-label="Sticker finish" style={phoneLook ? { display: 'flex', justifyContent: 'flex-start', gap: '6px', flexShrink: 0 } : { marginLeft: 'auto', display: 'flex', gap: '6px' }}>
      {FINISHES.map((fn) => {
        const on = fn === finish;
        return (
          <button key={fn} className="mini" onClick={() => onFinish(fn)} aria-pressed={on ? 'true' : 'false'} style={{ padding: '0 12px', background: on ? '#3a2e24' : 'rgba(255,255,255,.7)', color: on ? '#fffdf8' : '#3a2e24', flexShrink: phoneLook ? 0 : undefined }}>{fn}</button>
        );
      })}
    </div>
  );
  const closeButton = (
    <button className="closex" onClick={onClose} aria-label="Close sticker sheet" style={{ flexShrink: phoneLook ? 0 : undefined, width: '36px', height: '36px', borderRadius: '50%', border: 0, background: 'rgba(255,255,255,.75)', color: '#3a2e24', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
    </button>
  );
  return (
    <div className={closing ? 'veil closing' : 'veil'} style={{ position: 'absolute', inset: 0, zIndex: 50, background: 'rgba(247,241,230,.45)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', display: 'flex', alignItems: variant === 'phone' ? 'flex-end' : 'center', justifyContent: 'center' }}>
      <button aria-label="Close sticker sheet" onClick={onClose} style={{ position: 'absolute', inset: 0, border: 0, background: 'transparent', cursor: 'default' }}></button>
      <div role="dialog" aria-label={theme.title + ' sticker sheet'} ref={dialog} className="sheetin" onPointerDown={onSheetDown} onPointerMove={onSheetMove} onPointerUp={onSheetUp} onPointerCancel={onSheetUp} style={Object.assign({ position: 'relative', boxSizing: 'border-box', background: theme.paper, boxShadow: '0 30px 60px rgba(60,40,20,.28), 0 2px 0 rgba(255,255,255,.6) inset', display: 'flex', flexDirection: 'column', gap: '16px', touchAction: touch ? 'none' : undefined }, look.dialog)}>
        {variant === 'phone' && <span aria-hidden="true" style={{ alignSelf: 'center', flexShrink: 0, width: '42px', height: '5px', marginBottom: '-4px', borderRadius: '3px', background: 'currentColor', opacity: 0.25 }}></span>}
        {phoneLook ? (
          // Phones: two rows. Row 1 is the full pack name (never cut off) with the count under it and
          // the round close button on the right; row 2 is the matte / glitter buttons. The name gets
          // room below it so the tails of script letters (y, g, f, q) clear the count: 16 px, since the
          // f of fairycore hangs deepest (10 px still let it reach the count's line).
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flex: '1 1 auto', minWidth: 0 }}>
                <h2 style={{ margin: 0, paddingBottom: '16px', fontFamily: theme.font, fontWeight: 400, fontSize: look.title + 'px', lineHeight: 1.25, color: fg }}>{theme.title}</h2>
                {countLabel}
              </div>
              {closeButton}
            </div>
            {finishGroup}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <h2 style={{ margin: 0, fontFamily: theme.font, fontWeight: 400, fontSize: look.title + 'px', lineHeight: 1.2, color: fg }}>{theme.title}</h2>
            {countLabel}
            {finishGroup}
            {closeButton}
          </div>
        )}
        <p style={{ margin: 0, fontSize: '11px', letterSpacing: '.6px', color: fg, opacity: 0.75 }}>{touch
          ? 'drag any edge or corner to pull it off like a real sticker · then tap the ' + objLower + ' to stick it'
          : 'tap to peel, or grab any edge or corner and pull it off like a real sticker · then stick it on the ' + objLower}</p>
        <div ref={scroller} className={phoneLook ? 'sheetscroll nobar' : 'sheetscroll'} style={{ overflowY: 'auto', margin: '0 -8px', padding: '0 8px 4px', flex: touch ? '1 1 auto' : undefined, minHeight: touch ? 0 : undefined, overscrollBehavior: 'contain', touchAction: touch ? 'pan-y' : undefined }}>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${look.cols}, minmax(0, 1fr))`, gap: look.gap }}>
            {pack.kinds.map((k) => {
              const d = DEFS[k];
              const mask = 'url(' + d.src + ')';
              const isPeel = !!peel && peel.k === k;
              const v = peelView(peel, k);
              const stuck = Math.round((184 - v.xf) * 10) / 10;
              return (
                <button key={k} className="sheetpick" onClick={(e) => peelApi.key(e, k)} onPointerDown={(e) => onPickDown(e, k)} onPointerMove={(e) => onPickMove(e, k)} onPointerUp={(e) => onPickUp(e, k)} onPointerCancel={(e) => onPickUp(e, k)} aria-label={'Peel the ' + d.name.toLowerCase() + ' sticker'} style={{ color: fg, touchAction: overflow ? 'pan-y' : 'none', zoom: pickZoom }}>
                  <span className="pbox" style={{ position: 'relative', display: 'block', width: '130px', height: '130px' }}>
                    {overflow && <><span className="pedge" style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '30%', touchAction: 'none', zIndex: 1 }}></span><span className="pedge" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '30%', touchAction: 'none', zIndex: 1 }}></span></>}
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
// On tablet and phone there's no hover: drag anywhere to move the sticker (it keeps its distance from
// your finger, so the finger doesn't hide it) and let go over the object to stick it there; a tap
// still sticks it where you tap.
export function CarriedSticker({ kind, glitter, gx, gy, size, objLower, touch, onMove, onDrop, onGhost, onDropAt }) {
  const d = DEFS[kind];
  const tdrag = useRef(null);
  const tDown = (e) => {
    if (e.currentTarget.setPointerCapture) { e.currentTarget.setPointerCapture(e.pointerId); }
    tdrag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, gx: gx, gy: gy, moved: false };
  };
  const tMove = (e) => {
    const t = tdrag.current;
    if (!t || t.id !== e.pointerId) { return; }
    const dx = e.clientX - t.x;
    const dy = e.clientY - t.y;
    if (!t.moved && Math.hypot(dx, dy) < 8) { return; }
    t.moved = true;
    onGhost({ x: t.gx + dx, y: t.gy + dy });
  };
  const tUp = (e) => {
    const t = tdrag.current;
    if (!t || t.id !== e.pointerId) { return; }
    tdrag.current = null;
    const el = e.currentTarget;
    if (!t.moved) { onDropAt(e.clientX, e.clientY, el); return; }
    const root = el.closest('[data-root]').getBoundingClientRect();
    onDropAt(root.left + t.gx + (e.clientX - t.x), root.top + t.gy + (e.clientY - t.y), el);
  };
  const tCancel = () => { tdrag.current = null; };
  const handlers = touch
    ? { onPointerDown: tDown, onPointerMove: tMove, onPointerUp: tUp, onPointerCancel: tCancel, style: { touchAction: 'none' } }
    : { onPointerMove: onMove, onClick: onDrop };
  const tip = touch
    ? { bottom: 'calc(18px + env(safe-area-inset-bottom))', maxWidth: 'calc(100% - 32px)', boxSizing: 'border-box', textAlign: 'center', lineHeight: 1.5 }
    : { top: '18px' };
  const mask = 'url(' + d.src + ')';
  const gsz = Math.round(size * 1.15);
  return (
    <div className="carry" {...handlers} aria-label={(touch ? 'Drag or tap' : 'Click') + ' on the object to stick your sticker'} role="button">
      <div style={{ position: 'absolute', ...tip, left: '50%', width: touch ? 'max-content' : undefined, transform: 'translateX(-50%)', background: '#3a2e24', color: '#fffdf8', fontSize: '11px', letterSpacing: '1px', padding: '9px 16px', borderRadius: '20px', boxShadow: '0 6px 16px rgba(0,0,0,.2)', pointerEvents: 'none' }}>{touch ? 'drag it onto the ' + objLower + ' or tap a spot · tap outside to put it back' : 'click on the ' + objLower + ' to stick it · click outside to put it back'}</div>
      <div className="ghost" style={{ position: 'absolute', left: gx + 'px', top: gy + 'px', width: gsz + 'px', height: gsz + 'px', transform: 'translate(-50%,-50%) rotate(-8deg)', pointerEvents: 'none', filter: 'drop-shadow(0 0.6px 0 rgba(60,40,20,.22)) drop-shadow(0 16px 14px rgba(40,25,15,.35))' }}>
        <img src={d.src} alt="" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }} />
        {glitter && <span className="glit" style={{ WebkitMaskImage: mask, maskImage: mask }}></span>}
      </div>
    </div>
  );
}
