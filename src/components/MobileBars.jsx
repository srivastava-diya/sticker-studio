import { useLayoutEffect, useRef, useState } from 'react';
import EnvelopeGrid from './EnvelopeGrid.jsx';
import { EDIT_TOOLS, RedoIcon, UndoIcon } from './EditBar.jsx';
import { DownIcon, ShareIcon } from './ExportBar.jsx';

// Tablet and phone controls: the floating edit pill, the action buttons and the phone's tray.

// Floating pill of edit tools over the bottom of the stage while a sticker is selected; it moves to
// the top of the stage whenever it would cover the selected sticker (or its handles).
// Pressing it must not reach the stage, which would deselect the sticker.
// The selected sticker's box on screen, its rotate and resize handles included.
const selBox = () => {
  const rot = document.querySelector('.stk .rot');
  const stk = rot && rot.closest('.stk');
  if (!stk) { return null; }
  return [stk, rot, ...stk.querySelectorAll('.rsz')].map((el) => el.getBoundingClientRect())
    .reduce((a, r) => ({ left: Math.min(a.left, r.left), right: Math.max(a.right, r.right), top: Math.min(a.top, r.top), bottom: Math.max(a.bottom, r.bottom) }));
};

export function EditPill({ act, btn }) {
  const ref = useRef(null);
  const [top, setTop] = useState(false);
  useLayoutEffect(() => {
    const pill = ref.current;
    const stage = pill && pill.offsetParent;
    const s = selBox();
    if (!stage || !s) { return; }
    const st = stage.getBoundingClientRect();
    const r = pill.getBoundingClientRect();
    const h = r.height + 8;
    const hits = (y0, y1) => s.left < r.right && s.right > r.left && s.top < y1 && s.bottom > y0;
    const coversBottom = hits(st.bottom - 14 - h, st.bottom);
    const coversTop = hits(st.top, st.top + 14 + h);
    const want = coversBottom && !coversTop;
    if (want !== top) { setTop(want); }
  });
  return (
    <div role="group" aria-label="Edit selected sticker" ref={ref} className="nocap" onPointerDown={(e) => e.stopPropagation()} style={{ position: 'absolute', left: 0, right: 0, [top ? 'top' : 'bottom']: '14px', width: 'max-content', maxWidth: 'calc(100% - 16px)', boxSizing: 'border-box', margin: '0 auto', zIndex: 20, display: 'flex', alignItems: 'center', gap: '4px', padding: '6px', background: '#fffdf8', borderRadius: '26px', boxShadow: '0 10px 24px rgba(60,40,20,.2), 0 1px 0 #e6ddcd' }}>
      {EDIT_TOOLS.map(([k, label, icon]) => (
        <button key={k} className="tool" onClick={act[k]} aria-label={label} style={{ flex: "0 1 auto", width: btn + "px", minWidth: '30px', height: btn + 'px', padding: 0, borderRadius: '50%', borderColor: '#ece3d4' }}>{icon}</button>
      ))}
    </div>
  );
}

const wide = { flex: 1, borderRadius: '12px', border: '1px solid #d9ccb6', background: '#fffdf8', color: '#7a6a5a', fontFamily: 'inherit', fontSize: '10.5px', letterSpacing: '1.2px', textTransform: 'uppercase', cursor: 'pointer' };

function Toast({ toast }) {
  if (!toast) { return null; }
  return <span role="status" style={{ position: 'absolute', right: 0, bottom: 'calc(100% + 8px)', zIndex: 5, fontSize: '11px', letterSpacing: '.5px', color: '#3a2e24', background: '#fffdf8', padding: '7px 12px', borderRadius: '14px', boxShadow: '0 4px 12px rgba(60,40,20,.16)', whiteSpace: 'nowrap' }}>{toast}</span>;
}

function History({ act, h, w }) {
  const s = { flex: `0 0 ${w}px`, height: h + 'px', borderRadius: '12px' };
  return (
    <>
      <button className="tool" onClick={act.undo} aria-label="Undo" title="Undo (Ctrl+Z)" style={s}><UndoIcon /></button>
      <button className="tool" onClick={act.redo} aria-label="Redo" title="Redo (Ctrl+Shift+Z)" style={s}><RedoIcon /></button>
      <button className="btn" onClick={act.peelAll} style={Object.assign({ height: h + 'px' }, wide)}>peel all</button>
      <button className="btn" onClick={act.resetAll} style={Object.assign({ height: h + 'px' }, wide)}>reset all</button>
    </>
  );
}

function Exports({ onExport, h }) {
  const s = { flex: 1, height: h + 'px', justifyContent: 'center', padding: 0 };
  return (
    <>
      <button className="savebtn" onClick={(e) => onExport(e, 'png')} aria-label="Download as PNG" style={s}><DownIcon />png</button>
      <button className="savebtn" onClick={(e) => onExport(e, 'jpeg')} aria-label="Download as JPG" style={s}><DownIcon />jpg</button>
      <button className="savebtn dark" onClick={(e) => onExport(e, 'share')} style={s}><ShareIcon />share</button>
    </>
  );
}

// iPad: the packs card, then one row with undo, redo, peel all, reset all, png, jpg and share.
export function TabletBar({ act, onOpen, onExport, toast }) {
  return (
    <aside aria-label="Sticker packs" style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <EnvelopeGrid variant="tablet" onOpen={onOpen} />
      <div style={{ position: 'relative', display: 'flex', gap: '8px' }}>
        <History act={act} h={48} w={48} />
        <Toast toast={toast} />
        <Exports onExport={onExport} h={48} />
      </div>
    </aside>
  );
}

// Phone: a bottom tray with "packs" (swipeable envelopes) and "actions" tabs.
export function PhoneTray({ act, onOpen, onExport, toast }) {
  const [tab, setTab] = useState('packs');
  const tabBtn = (id) => {
    const on = tab === id;
    return <button className="traytab" role="tab" aria-selected={on ? 'true' : 'false'} onClick={() => setTab(id)} style={{ background: on ? '#fffdf8' : 'transparent', color: on ? '#3a2e24' : '#7a6a5a', boxShadow: on ? '0 1px 3px rgba(60,40,20,.15)' : 'none' }}>{id}</button>;
  };
  return (
    <aside aria-label="Sticker packs and actions" style={{ flexShrink: 0, position: 'relative', background: '#fffdf8', borderRadius: '22px', padding: '8px 10px 12px', boxShadow: '0 1px 0 #e6ddcd, 0 -6px 24px rgba(90,70,40,.08)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div role="tablist" aria-label="Tray" style={{ display: 'flex', gap: '6px', padding: '3px', borderRadius: '14px', background: '#f3ece0' }}>
        {tabBtn('packs')}
        {tabBtn('actions')}
      </div>
      <div style={{ height: '100px' }}>
        {tab === 'packs' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            <EnvelopeGrid variant="phone" onOpen={onOpen} />
            <p style={{ margin: 0, textAlign: 'center', fontSize: '10px', letterSpacing: '1.3px', textTransform: 'lowercase', color: '#7a6a5a' }}>swipe to discover more packs <span className="nudge" aria-hidden="true">→</span></p>
          </div>
        )}
        {tab === 'actions' && (
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', gap: '6px' }}><History act={act} h={34} w={44} /></div>
            <div style={{ position: 'relative', display: 'flex', gap: '6px' }}>
              <Toast toast={toast} />
              <Exports onExport={onExport} h={34} />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
