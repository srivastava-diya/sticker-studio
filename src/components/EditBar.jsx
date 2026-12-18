// The "editing" card for the selected sticker, then undo / redo / peel all / reset all.
const Icon = ({ size = 16, sw = '2.2', join = true, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin={join ? 'round' : undefined} aria-hidden="true">{children}</svg>
);

const wideBtn = { flex: 1, height: '42px', borderRadius: '12px', border: '1px solid #d9ccb6', background: '#fffdf8', color: '#7a6a5a', fontFamily: 'inherit', fontSize: '10.5px', letterSpacing: '1.2px', textTransform: 'uppercase', cursor: 'pointer' };
const histBtn = { flex: '0 0 42px', height: '42px', borderRadius: '12px' };

export default function EditBar({ sel, act }) {
  return (
    <>
      <div style={{ background: '#fffdf8', borderRadius: '18px', padding: '14px 16px', boxShadow: '0 1px 0 #e6ddcd, 0 10px 30px rgba(90,70,40,.08)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {!sel && (
          <p style={{ margin: 0, fontSize: '11px', lineHeight: 1.6, letterSpacing: '.5px', color: '#7a6a5a' }}>tap a sticker on the object to resize, flip or change its finish</p>
        )}
        {sel && (
          <>
            <p style={{ margin: 0, fontSize: '11px', letterSpacing: '1px', color: '#7a6a5a' }}>editing: <span style={{ color: '#3a2e24' }}>{sel.name}</span> · {sel.finish} · {sel.rot}</p>
            <div role="group" aria-label="Edit selected sticker" style={{ display: 'flex', gap: '4px', justifyContent: 'space-between' }}>
              <button className="tool" onClick={act.shrink} aria-label="Make sticker smaller"><Icon join={false}><path d="M5 12h14"></path></Icon></button>
              <button className="tool" onClick={act.grow} aria-label="Make sticker bigger"><Icon join={false}><path d="M5 12h14M12 5v14"></path></Icon></button>
              <button className="tool" onClick={act.rotL} aria-label="Rotate sticker 15 degrees left"><Icon><path d="M4 12a8 8 0 1 0 2.3-5.6"></path><path d="M4 4v5h5"></path></Icon></button>
              <button className="tool" onClick={act.rotR} aria-label="Rotate sticker 15 degrees right"><Icon><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></Icon></button>
              <button className="tool" onClick={act.flip} aria-label="Flip sticker"><Icon size={18} sw="2"><path d="M12 3v18"></path><path d="M9 7 4 17h5z"></path><path d="M15 7l5 10h-5z"></path></Icon></button>
              <button className="tool" onClick={act.cycleFinish} aria-label="Change sticker finish"><Icon size={18} sw="2"><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"></path></Icon></button>
              <button className="tool" onClick={act.removeSel} aria-label="Remove sticker"><Icon sw="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></Icon></button>
            </div>
          </>
        )}
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button className="tool" onClick={act.undo} aria-label="Undo" title="Undo (Ctrl+Z)" style={histBtn}><Icon><path d="M9 14 4 9l5-5"></path><path d="M4 9h10a6 6 0 0 1 0 12h-3"></path></Icon></button>
        <button className="tool" onClick={act.redo} aria-label="Redo" title="Redo (Ctrl+Shift+Z)" style={histBtn}><Icon><path d="m15 14 5-5-5-5"></path><path d="M20 9H10a6 6 0 0 0 0 12h3"></path></Icon></button>
        <button className="btn" onClick={act.peelAll} style={wideBtn}>peel all</button>
        <button className="btn" onClick={act.resetAll} style={wideBtn}>reset all</button>
      </div>
    </>
  );
}
