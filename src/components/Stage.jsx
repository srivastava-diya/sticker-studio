import { useLayoutEffect, useRef, useState } from 'react';
import Sticker from './Sticker.jsx';
import { ObjectAbove, ObjectBelow, ObjectLeft, ObjectOver, ObjectRight, ObjectUnder } from './Objects.jsx';

// The gridded mat with the current object, its writing area, photo and placed stickers.
// Desktop passes `fit` (the object's scale). Tablet and phone pass `room` instead: the margins
// [x, y] the object keeps inside the mat, and the scale is worked out from the mat's real size.
// `touch` switches the hints to "tap"; `children` (the floating edit toolbar) sit over the mat.
export default function Stage({ obj, fit, room, touch, list, size, sel, dragging, rotating, resizing, stickerHandlers, ink, photo, onPickPhoto, onDeselect, children }) {
  const id = obj.id;
  const paper = useRef(null);
  const [box, setBox] = useState(null);
  useLayoutEffect(() => {
    const el = paper.current;
    if (!room || !el) { return undefined; }
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [!!room]);
  const scale = room
    ? (box ? Math.round(Math.min(1.6, (box.w - room[0]) / (obj.fw || obj.w), (box.h - room[1]) / (obj.fh || obj.h)) * 1000) / 1000 : 0)
    : fit;
  const mobile = !!room;
  // On tablet and phone the writing hint goes once you've stuck a sticker of your own here
  // (new stickers get ids starting with 'n'; undo or reset brings the hint back).
  const stuck = touch && list.some((p) => p.id[0] === 'n');
  return (
    <div ref={paper} className="paper" onPointerDown={onDeselect} style={{ flexGrow: 1, minWidth: 0, minHeight: mobile ? 0 : undefined, overflow: mobile ? 'hidden' : undefined, touchAction: mobile ? 'none' : undefined, borderRadius: '22px', boxShadow: '0 1px 0 #e6ddcd, 0 10px 30px rgba(90,70,40,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {!!obj.ink && !ink.writing && !ink.text && !stuck && (
        <label htmlFor="ink-input" className="hint">
          <span style={{ fontFamily: "'Homemade Apple', cursive", fontSize: '17px', color: '#3a2e24', background: '#fffdf8', padding: '6px 14px 4px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(60,40,20,.14)' }}>{touch ? 'tap' : 'click'} to start writing</span>
          <svg width="90" height="70" viewBox="0 0 90 70" fill="none" stroke="#3a2e24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: '60px' }}><path d="M6 4 C 20 30, 44 46, 78 58"></path><path d="M64 60 L 79 58 L 72 45"></path></svg>
        </label>
      )}
      {id === 'album' && !photo && (
        <label htmlFor="photo-input" className="hint" style={{ top: 'auto', bottom: '14px', left: '18px', flexDirection: 'row', alignItems: 'flex-end', gap: '4px', cursor: 'pointer' }}>
          <span style={{ fontFamily: "'Homemade Apple', cursive", fontSize: '16px', color: '#3a2e24', background: '#fffdf8', padding: '6px 14px 4px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(60,40,20,.14)', whiteSpace: 'nowrap' }}>add a photo</span>
          <svg width="56" height="46" viewBox="0 0 56 46" fill="none" stroke="#3a2e24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginBottom: '14px' }}><path d="M4 40 C 20 38, 36 30, 50 8"></path><path d="M39 10 L 51 7 L 52 19"></path></svg>
        </label>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <ObjectAbove id={id} />
        <div style={{ display: 'flex', alignItems: 'center', filter: 'drop-shadow(0 20px 18px rgba(60,40,20,.22)) drop-shadow(0 3px 3px rgba(60,40,20,.18))' }}>
          <ObjectLeft id={id} />
          <div data-surface style={{ position: 'relative', overflow: 'hidden', width: obj.w + 'px', height: obj.h + 'px', borderRadius: obj.r, background: obj.bg, clipPath: obj.clip }}>
            {!!obj.ink && (
              <textarea id="ink-input" className="ink" aria-label={obj.ink.label} placeholder={obj.ink.placeholder} value={ink.text} onChange={ink.onChange} onFocus={ink.onFocus} onBlur={ink.onBlur} spellCheck="false" style={{ top: obj.ink.top + 'px', left: obj.ink.left + 'px', width: obj.ink.w + 'px', height: obj.ink.h + 'px', color: obj.ink.color }}></textarea>
            )}
            <ObjectUnder id={id} photo={photo} />
            {list.map((p) => (
              <Sticker key={p.id} p={p} size={size} isSel={sel === p.id} lifted={dragging === p.id} rotating={rotating === p.id} resizing={resizing === p.id} h={stickerHandlers} />
            ))}
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 8000, borderRadius: 'inherit', background: obj.shade, boxShadow: obj.edge }}></div>
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 9000 }}>
              <ObjectOver id={id} />
            </div>
          </div>
          <ObjectRight id={id} />
        </div>
        <ObjectBelow id={id} photo={photo} onPickPhoto={onPickPhoto} />
      </div>
      {children}
    </div>
  );
}
