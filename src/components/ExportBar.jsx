// Status toast plus the png / jpg / share buttons.
export const DownIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg>
);

export const ShareIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"></path><path d="M12 3v12"></path><path d="M7 8l5-5 5 5"></path></svg>
);

const btn = { flex: 1, justifyContent: 'center', padding: 0 };

export default function ExportBar({ toast, onExport }) {
  return (
    <div style={{ position: 'relative', display: 'flex', gap: '6px' }}>
      {toast && (
        <span role="status" style={{ position: 'absolute', right: 0, bottom: 'calc(100% + 8px)', zIndex: 5, fontSize: '11px', letterSpacing: '.5px', color: '#3a2e24', background: '#fffdf8', padding: '7px 12px', borderRadius: '14px', boxShadow: '0 4px 12px rgba(60,40,20,.16)', whiteSpace: 'nowrap' }}>{toast}</span>
      )}
      <button className="savebtn" onClick={(e) => onExport(e, 'png')} aria-label="Download as PNG" style={btn}><DownIcon />png</button>
      <button className="savebtn" onClick={(e) => onExport(e, 'jpeg')} aria-label="Download as JPG" style={btn}><DownIcon />jpg</button>
      <button className="savebtn dark" onClick={(e) => onExport(e, 'share')} style={btn}>
        <ShareIcon />
        share
      </button>
    </div>
  );
}
