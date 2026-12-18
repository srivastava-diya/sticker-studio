// Title spelled in letter stickers, tagline, sticker count and the ASMR switch.
const LETTERS = [
  ['t00', 54, 66, 'translateY(2px) rotate(-7deg)'],
  ['n_T', 53, 66, 'translateY(-3px) rotate(4deg)'],
  ['t02', 51, 66, 'translateY(1px) rotate(-3deg)'],
  ['n_c', 46, 54, 'translateY(4px) rotate(6deg)'],
  ['c_K', 56, 66, 'translateY(3px) rotate(-5deg)'],
  ['n_E', 51, 66, 'translateY(-1px) rotate(3deg)'],
  ['t06', 54, 66, 'translateY(2px) rotate(-6deg)'],
  ['n_s', 48, 54, 'translateY(5px) rotate(5deg)', '22px'],
  ['t08', 50, 66, 'translateY(3px) rotate(-4deg)'],
  ['t09', 71, 66, 'translateY(-1px) rotate(3deg)'],
  ['t10', 62, 66, 'translateY(1px) rotate(-6deg)'],
  ['n_i', 23, 66, 'translateY(-3px) rotate(4deg)'],
  ['n_O', 55, 66, 'translateY(2px) rotate(-3deg)'],
];

const BARS = [[5, '0s'], [11, '.15s'], [7, '.3s'], [9, '.45s']];

function AsmrSwitch({ sound, onToggle, style }) {
  const barCls = sound ? 'bar on' : 'bar';
  return (
    <button className="asmr" onClick={onToggle} role="switch" aria-checked={sound ? 'true' : 'false'} aria-label="ASMR sound" style={style}>
      <span aria-hidden="true" style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '12px' }}>
        {BARS.map(([h, d]) => (
          <span key={d} className={barCls} style={{ width: '2px', height: h + 'px', animationDelay: d }}></span>
        ))}
      </span>
      <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: '16px', letterSpacing: '.2px', lineHeight: 1 }}>asmr</span>
      <span aria-hidden="true" style={{ position: 'relative', width: '28px', height: '16px', borderRadius: '8px', background: sound ? '#3a2e24' : '#d9cfc0', transition: 'background .2s ease' }}>
        <span style={{ position: 'absolute', top: '2px', left: (sound ? 14 : 2) + 'px', width: '12px', height: '12px', borderRadius: '50%', background: '#fffdf8', boxShadow: '0 1px 2px rgba(0,0,0,.25)', transition: 'left .2s ease' }}></span>
      </span>
    </button>
  );
}

const TAGLINE = 'pick an object · open a pack · peel a sticker · stick it anywhere';

// variant: desktop, tablet or phone. titleZoom shrinks the letter stickers (iPad .92, phones .5–.53).
export default function Header({ variant = 'desktop', titleZoom = 1, countLabel, sound, onToggleSound }) {
  const title = (style) => (
    <h1 aria-label="sticker studio" style={Object.assign({ margin: 0, height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }, style)}>
      {LETTERS.map(([f, w, h, t, ml]) => (
        <img key={f} className="tl" src={`/assets/letters/${f}.webp`} alt="" style={{ width: w + 'px', height: h + 'px', transform: t, marginLeft: ml }} />
      ))}
    </h1>
  );
  if (variant !== 'desktop') {
    // Title (and on iPad the tagline) centred, then the count on the left and ASMR on the right.
    const phone = variant === 'phone';
    return (
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: phone ? '8px' : '12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          {title({ zoom: titleZoom })}
          {!phone && <p style={{ margin: 0, fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b5d4f', textAlign: 'center' }}>{TAGLINE}</p>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <p style={{ margin: 0, fontSize: phone ? '11px' : '12px', letterSpacing: '1px', color: '#6b5d4f' }}>{countLabel}</p>
          <AsmrSwitch sound={sound} onToggle={onToggleSound} style={{ flexShrink: 0 }} />
        </div>
      </div>
    );
  }
  return (
    // The title centred on its own row; below it the count (left edge), the tagline (centred) and
    // the ASMR switch (right edge) share one line. The side columns are equal so both stay centred.
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)', alignItems: 'center', columnGap: '24px', rowGap: '10px' }}>
      {title({ gridColumn: '1 / 4', gridRow: 1 })}
      <p style={{ gridColumn: 1, gridRow: 2, justifySelf: 'start', margin: 0, fontSize: '13px', lineHeight: 1.4, letterSpacing: '1px', color: '#6b5d4f' }}>{countLabel}</p>
      <p style={{ gridColumn: 2, gridRow: 2, margin: 0, textAlign: 'center', fontSize: '13px', letterSpacing: '1.6px', textTransform: 'uppercase', color: '#6b5d4f' }}>{TAGLINE}</p>
      <AsmrSwitch sound={sound} onToggle={onToggleSound} style={{ gridColumn: 3, gridRow: 2, justifySelf: 'end' }} />
    </div>
  );
}
