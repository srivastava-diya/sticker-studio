import { MARIGOLDS, MIRROR_STARS, RINGS } from '../data/objects.js';

// Shapes and decorations for the 16 objects. Each object has up to six slots, matching where
// they sit in the original markup:
//   ObjectAbove  - above the object (handles, lids)
//   ObjectLeft   - left of the surface, inside the drop shadow (notebook rings)
//   ObjectUnder  - inside the surface, under the stickers (album photo, notebook label)
//   ObjectOver   - inside the surface, over the stickers (z-index 9000 layer)
//   ObjectRight  - right of the surface, inside the drop shadow (notebook page edges)
//   ObjectBelow  - below the object (stands, bases, wheels, the album photo button)

const abs = (s) => ({ position: 'absolute', ...s });
const photoCorner = (pos, angle, clip) => abs({ ...pos, width: '30px', height: '30px', background: `linear-gradient(${angle}, #e9d4a0, #b8975a)`, clipPath: clip });
const trunkCorner = (pos, angle, clip) => abs({ ...pos, width: '30px', height: '30px', background: `linear-gradient(${angle}, #f0d27a, #b8893a)`, clipPath: clip });
const lens = 'radial-gradient(circle at 38% 34%, rgba(255,255,255,.6) 0 6%, transparent 7%), radial-gradient(circle, #0b0d18 0 28%, #252a44 29% 44%, #090a10 45% 62%, #3a3746 63% 100%)';
const pin = (pos, grad) => abs({ ...pos, width: '18px', height: '18px', borderRadius: '50%', background: grad, boxShadow: '2px 4px 3px rgba(0,0,0,.35)' });
const postLine = (top) => abs({ left: '55%', right: '26px', top, height: '1.5px', background: '#b59c74' });

export function ObjectAbove({ id }) {
  if (id === 'trunk') {
    return <div aria-hidden="true" style={{ width: '130px', height: '24px', boxSizing: 'border-box', border: '8px solid #b8893a', borderBottom: 0, borderRadius: '14px 14px 0 0', boxShadow: 'inset 0 2px 0 #e9c873' }}></div>;
  }
  if (id === 'tote') {
    const handle = { width: '120px', height: '90px', boxSizing: 'border-box', border: '9px solid #d4b98d', borderBottom: 0, borderRadius: '70px 70px 0 0', boxShadow: 'inset 0 2px 0 rgba(255,255,255,.4)' };
    return (
      <div aria-hidden="true" style={{ width: '360px', display: 'flex', justifyContent: 'space-between', marginBottom: '-6px' }}>
        <div style={handle}></div>
        <div style={handle}></div>
      </div>
    );
  }
  if (id === 'jar') {
    return (
      <>
        <div aria-hidden="true" style={{ width: '280px', height: '40px', borderRadius: '18px 18px 6px 6px', background: 'repeating-linear-gradient(90deg, rgba(214,72,80,.55) 0 10px, rgba(0,0,0,0) 10px 20px), repeating-linear-gradient(0deg, rgba(214,72,80,.55) 0 10px, rgba(0,0,0,0) 10px 20px), #fbf1ee', boxShadow: '0 3px 4px rgba(0,0,0,.15)' }}></div>
        <div aria-hidden="true" style={{ width: '236px', height: '8px', marginTop: '-2px', background: 'linear-gradient(90deg, #b48a52, #dcbc84 40%, #b48a52)', borderRadius: '4px' }}></div>
      </>
    );
  }
  if (id === 'suitcase') {
    return <div aria-hidden="true" style={{ width: '120px', height: '26px', boxSizing: 'border-box', border: '9px solid #b98c82', borderBottom: 0, borderRadius: '16px 16px 0 0' }}></div>;
  }
  return null;
}

export function ObjectLeft({ id }) {
  if (id !== 'notebook') { return null; }
  return (
    <div aria-hidden="true" style={{ position: 'relative', zIndex: 2, width: '36px', height: '440px', marginRight: '-24px', boxSizing: 'border-box', padding: '22px 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      {RINGS.map((r) => (
        <div key={r} style={{ width: '36px', height: '12px', borderRadius: '7px', background: 'linear-gradient(180deg, #fbfbfc 0%, #c9ccd2 40%, #8b9098 75%, #5f636a 100%)', boxShadow: '0 2px 2px rgba(40,30,20,.35), inset 0 1px 0 rgba(255,255,255,.9)', transform: 'rotate(-9deg)' }}></div>
      ))}
    </div>
  );
}

export function ObjectRight({ id }) {
  if (id !== 'notebook') { return null; }
  return <div aria-hidden="true" style={{ width: '7px', height: '426px', marginLeft: '-1px', borderRadius: '0 6px 6px 0', background: 'repeating-linear-gradient(180deg, #fbf6ea 0 2px, #e2d7c2 2px 3px)' }}></div>;
}

export function ObjectUnder({ id, photo }) {
  if (id === 'album') {
    return (
      <div aria-hidden="true" style={abs({ inset: 0, pointerEvents: 'none', zIndex: 0 })}>
        <div style={abs({ top: '38px', left: '50%', width: '262px', marginLeft: '-131px', boxSizing: 'border-box', padding: '14px 14px 18px', background: 'linear-gradient(170deg, #f6eedd, #e9dcc2)', boxShadow: '0 6px 12px rgba(0,0,0,.45), 0 1px 2px rgba(0,0,0,.4)', transform: 'rotate(-3deg)' })}>
          <div style={{ position: 'relative', width: '234px', height: '250px', overflow: 'hidden', background: 'linear-gradient(180deg, #f9c6cf 0%, #fbd9c4 55%, #fde8c8 100%)' }}>
            {photo && (
              <img src={photo} alt="" style={abs({ inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(.28) contrast(.94) saturate(.9)' })} />
            )}
            {!photo && (
              <>
                <div style={abs({ top: '46px', left: '50%', marginLeft: '-34px', width: '68px', height: '68px', borderRadius: '50%', background: 'radial-gradient(circle at 40% 38%, #fff6c9, #ffd27a 60%, #f7b267)' })}></div>
                <div style={abs({ top: '34px', left: '22px', width: '58px', height: '18px', borderRadius: '12px', background: '#fff7f2', boxShadow: '16px -8px 0 -2px #fff7f2' })}></div>
                <div style={abs({ top: '74px', right: '18px', width: '50px', height: '16px', borderRadius: '10px', background: '#fff7f2', boxShadow: '-14px -7px 0 -2px #fff7f2' })}></div>
                <div style={abs({ bottom: '-70px', left: '-40px', width: '220px', height: '150px', borderRadius: '50%', background: '#a8c8a0' })}></div>
                <div style={abs({ bottom: '-80px', right: '-50px', width: '240px', height: '150px', borderRadius: '50%', background: '#8db58a' })}></div>
                <div style={abs({ bottom: '30px', left: '64px', width: '34px', height: '26px', background: '#f4a7b9' })}></div>
                <div style={abs({ bottom: '56px', left: '60px', width: 0, height: 0, borderLeft: '21px solid transparent', borderRight: '21px solid transparent', borderBottom: '18px solid #c96f7e' })}></div>
                <div style={abs({ bottom: '30px', left: '76px', width: '10px', height: '14px', background: '#8a5a4a' })}></div>
                <div style={abs({ inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(90,50,20,.22))', mixBlendMode: 'multiply' })}></div>
              </>
            )}
          </div>
          <div style={photoCorner({ top: '-7px', left: '-7px' }, '135deg', 'polygon(0 0, 100% 0, 0 100%)')}></div>
          <div style={photoCorner({ top: '-7px', right: '-7px' }, '225deg', 'polygon(0 0, 100% 0, 100% 100%)')}></div>
          <div style={photoCorner({ bottom: '-7px', left: '-7px' }, '45deg', 'polygon(0 0, 0 100%, 100% 100%)')}></div>
          <div style={photoCorner({ bottom: '-7px', right: '-7px' }, '315deg', 'polygon(100% 0, 100% 100%, 0 100%)')}></div>
        </div>
      </div>
    );
  }
  if (id === 'notebook') {
    return (
      <div aria-hidden="true" style={abs({ inset: 0, pointerEvents: 'none', zIndex: 0 })}>
        <div style={abs({ top: '14px', bottom: '14px', left: '40px', right: '14px', border: '1.5px dashed rgba(250,244,230,.55)', borderRadius: '10px' })}></div>
        <div style={abs({ top: '92px', left: '50%', marginLeft: '10px', transform: 'translateX(-50%)', width: '176px', boxSizing: 'border-box', padding: '14px 10px 12px', background: 'linear-gradient(180deg, #fbf6ea, #efe5d1)', borderRadius: '6px', boxShadow: '0 2px 4px rgba(30,40,25,.3), inset 0 0 0 3px #fbf6ea, inset 0 0 0 4px #c9a55c', textAlign: 'center' })}>
          <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '34px', lineHeight: 1, color: '#3f4c3c' }}>notes</p>
          <p style={{ margin: '6px 0 0', fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '2.4px', color: '#8a7a5e' }}>VOL. 07 · 2026</p>
        </div>
      </div>
    );
  }
  return null;
}

export function ObjectOver({ id }) {
  switch (id) {
    case 'tablet':
      return (
        <div style={abs({ top: '20px', left: '20px', width: '70px', height: '70px', borderRadius: '22px', background: 'linear-gradient(145deg, #555a62, #3c4047)', boxShadow: '0 3px 5px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.18), inset 0 -1px 0 rgba(0,0,0,.3)' })}>
          <div style={abs({ top: '9px', left: '9px', width: '28px', height: '28px', borderRadius: '50%', background: 'radial-gradient(circle at 38% 34%, rgba(255,255,255,.55) 0 7%, transparent 8%), radial-gradient(circle, #0c0e18 0 30%, #262a40 31% 46%, #0a0b10 47% 64%, #34363f 65% 100%)', boxShadow: '0 1px 2px rgba(0,0,0,.5), inset 0 0 0 1.5px #5b5e66' })}></div>
          <div style={abs({ bottom: '10px', right: '10px', width: '20px', height: '20px', borderRadius: '50%', background: 'radial-gradient(circle, #1b1c22 0 55%, #2c2e35 56%)', boxShadow: 'inset 0 0 0 1.5px #55585f' })}></div>
          <div style={abs({ top: '12px', right: '12px', width: '10px', height: '10px', borderRadius: '50%', background: 'radial-gradient(circle, #fff4cf, #e2c98c)', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.2)' })}></div>
          <div style={abs({ bottom: '15px', left: '18px', width: '4px', height: '4px', borderRadius: '50%', background: '#1c1e23' })}></div>
        </div>
      );
    case 'phone':
      return (
        <div style={abs({ top: '16px', left: '16px', width: '104px', height: '104px', borderRadius: '30px', background: 'linear-gradient(150deg, rgba(255,255,255,.55), rgba(220,208,250,.35))', boxShadow: '0 3px 6px rgba(70,50,130,.25), inset 0 1px 0 rgba(255,255,255,.8), inset 0 0 0 1px rgba(255,255,255,.5)' })}>
          <div style={abs({ top: '9px', left: '9px', width: '42px', height: '42px', borderRadius: '50%', background: lens, boxShadow: '0 2px 4px rgba(40,20,80,.45), inset 0 0 0 2px #6d6880' })}></div>
          <div style={abs({ bottom: '9px', right: '9px', width: '42px', height: '42px', borderRadius: '50%', background: lens, boxShadow: '0 2px 4px rgba(40,20,80,.45), inset 0 0 0 2px #6d6880' })}></div>
          <div style={abs({ top: '20px', right: '20px', width: '13px', height: '13px', borderRadius: '50%', background: 'radial-gradient(circle, #fff7d6, #e8d08f)', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.15)' })}></div>
          <div style={abs({ bottom: '26px', left: '26px', width: '5px', height: '5px', borderRadius: '50%', background: '#4c4660' })}></div>
        </div>
      );
    case 'notebook':
      return (
        <>
          <div style={abs({ top: '22px', bottom: '22px', left: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
            {RINGS.map((r) => (
              <div key={r} style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#3f4c3c', boxShadow: 'inset 0 2px 1px rgba(0,0,0,.5), 0 1px 0 rgba(255,255,255,.25)' }}></div>
            ))}
          </div>
          <div style={abs({ top: 0, right: 0, width: '34px', height: '34px', borderRadius: '0 16px 0 0', background: 'linear-gradient(135deg, #f3dc9a, #c9a55c 55%, #9c7a36)', clipPath: 'polygon(0 0, 100% 0, 100% 100%)' })}></div>
          <div style={abs({ bottom: 0, right: 0, width: '34px', height: '34px', borderRadius: '0 0 16px 0', background: 'linear-gradient(45deg, #9c7a36, #c9a55c 45%, #f3dc9a)', clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' })}></div>
          <div style={abs({ top: 0, bottom: 0, right: '46px', width: '10px', background: 'linear-gradient(90deg, #5e2a2f, #8e4549 45%, #6a3035)', boxShadow: '1px 0 3px rgba(0,0,0,.3)' })}></div>
        </>
      );
    case 'suitcase':
      return <div style={abs({ left: 0, right: 0, top: '50%', height: '6px', background: '#c99d93' })}></div>;
    case 'pouch':
      return (
        <>
          <div style={abs({ inset: '14px', border: '1.5px dashed rgba(255,255,255,.65)', borderRadius: '30px' })}></div>
          <div style={abs({ top: '28px', left: '34px', right: '34px', height: '14px', borderRadius: '3px', background: 'repeating-linear-gradient(90deg, #e4e4ea 0 4px, #9b9ba6 4px 6px)', boxShadow: '0 1px 2px rgba(0,0,0,.25)' })}></div>
          <div style={abs({ top: '22px', right: '46px', width: '18px', height: '40px', borderRadius: '4px 4px 9px 9px', background: 'linear-gradient(90deg, #8f8f99, #f2f2f6 45%, #9d9da8)', boxShadow: '0 2px 3px rgba(0,0,0,.3)' })}></div>
          <div style={abs({ top: '58px', right: '47px', width: '16px', height: '16px', borderRadius: '50%', border: '3px solid #c3c3cc', boxSizing: 'border-box' })}></div>
        </>
      );
    case 'mirror':
      return (
        <>
          <div style={abs({ inset: '51px', borderRadius: '50%', border: '3px solid #d8b763', boxShadow: '0 0 0 2px rgba(0,0,0,.18), inset 0 0 22px rgba(40,50,90,.25)' })}></div>
          <div style={abs({ inset: '2px', borderRadius: '50%', border: '3px solid #d8b763' })}></div>
          {MIRROR_STARS.map((st, i) => (
            <div key={i} style={abs({ left: st.x + 'px', top: st.y + 'px', width: st.s + 'px', height: st.s + 'px', margin: `-${st.h}px 0 0 -${st.h}px`, background: '#f3d98a', clipPath: 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)' })}></div>
          ))}
          <div style={abs({ top: '8px', left: '50%', width: '34px', height: '34px', marginLeft: '-17px', borderRadius: '50%', boxShadow: '9px -2px 0 0 #f3d98a', transform: 'rotate(-20deg)' })}></div>
        </>
      );
    case 'cork':
      return (
        <>
          <div style={pin({ top: '46px', left: '70px' }, 'radial-gradient(circle at 35% 30%, #ffd1dc, #e2557a 60%, #a8304f)')}></div>
          <div style={pin({ top: '60px', right: '90px' }, 'radial-gradient(circle at 35% 30%, #d4ecff, #4f8fd6 60%, #2b5d9a)')}></div>
          <div style={pin({ bottom: '54px', left: '50%' }, 'radial-gradient(circle at 35% 30%, #fff3c4, #f0b429 60%, #b07c10)')}></div>
        </>
      );
    case 'trunk':
      return (
        <>
          <div style={abs({ inset: '22px', border: '3px solid #f2c14e', borderRadius: '8px' })}></div>
          <div style={abs({ inset: '32px', border: '2px dotted #f6e3b0', borderRadius: '6px' })}></div>
          {MARIGOLDS.map((m, i) => (
            <div key={i} style={abs({ left: m.x + 'px', top: m.y + 'px', width: '26px', height: '26px', margin: '-13px 0 0 -13px', borderRadius: '50%', background: 'radial-gradient(circle, #ffd54a 0 28%, #f39c34 30% 62%, #e07a1f 64%)', boxShadow: '0 1px 2px rgba(0,0,0,.3)' })}></div>
          ))}
          <div style={abs({ left: 0, right: 0, top: '112px', height: '12px', background: 'linear-gradient(180deg, #c9cdd2, #8c9198)', boxShadow: '0 2px 3px rgba(0,0,0,.25)' })}></div>
          <div style={abs({ top: '92px', left: '50%', width: '48px', height: '60px', marginLeft: '-24px', borderRadius: '6px', background: 'linear-gradient(160deg, #f0d27a, #b8893a)', boxShadow: '0 2px 4px rgba(0,0,0,.35)' })}>
            <div style={abs({ top: '22px', left: '50%', width: '10px', height: '10px', marginLeft: '-5px', borderRadius: '50%', background: '#3a2a14' })}></div>
            <div style={abs({ top: '30px', left: '50%', width: '4px', height: '12px', marginLeft: '-2px', background: '#3a2a14' })}></div>
          </div>
          <div style={trunkCorner({ top: 0, left: 0 }, '135deg', 'polygon(0 0, 100% 0, 100% 30%, 30% 30%, 30% 100%, 0 100%)')}></div>
          <div style={trunkCorner({ top: 0, right: 0 }, '225deg', 'polygon(0 0, 100% 0, 100% 100%, 70% 100%, 70% 30%, 0 30%)')}></div>
          <div style={trunkCorner({ bottom: 0, left: 0 }, '45deg', 'polygon(0 0, 30% 0, 30% 70%, 100% 70%, 100% 100%, 0 100%)')}></div>
          <div style={trunkCorner({ bottom: 0, right: 0 }, '315deg', 'polygon(70% 0, 100% 0, 100% 100%, 0 100%, 0 70%, 70% 70%)')}></div>
        </>
      );
    case 'passport':
      return (
        <>
          <div style={abs({ top: 0, bottom: 0, left: '16px', borderLeft: '1.5px dashed rgba(217,184,106,.55)' })}></div>
          <p style={abs({ top: '72px', left: 0, right: 0, margin: 0, textAlign: 'center', fontFamily: "'Instrument Serif', Georgia, serif", fontSize: '26px', letterSpacing: '7px', color: '#d9b86a', textShadow: '0 1px 0 rgba(0,0,0,.35)' })}>PASSPORT</p>
          <div style={abs({ top: '150px', left: '50%', width: '96px', height: '96px', marginLeft: '-48px', borderRadius: '50%', border: '2px solid #d9b86a', boxSizing: 'border-box' })}>
            <div style={abs({ inset: '-2px 22px', borderRadius: '50%', border: '2px solid #d9b86a' })}></div>
            <div style={abs({ left: '-2px', right: '-2px', top: '45px', height: '2px', background: '#d9b86a' })}></div>
            <div style={abs({ left: '6px', right: '6px', top: '22px', height: '2px', background: '#d9b86a' })}></div>
            <div style={abs({ left: '6px', right: '6px', bottom: '22px', height: '2px', background: '#d9b86a' })}></div>
          </div>
          <p style={abs({ bottom: '64px', left: 0, right: 0, margin: 0, textAlign: 'center', fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '4px', color: '#d9b86a' })}>TRAVEL · DIARY</p>
        </>
      );
    case 'tote':
      return <div style={abs({ left: 0, right: 0, top: 0, height: '30px', background: 'rgba(0,0,0,.07)', borderBottom: '1.5px dashed rgba(255,255,255,.7)' })}></div>;
    case 'jar':
      return (
        <>
          <div style={abs({ left: '22px', right: '22px', top: '18px', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,.7)' })}></div>
          <div style={abs({ left: '26px', right: '26px', top: '32px', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,.55)' })}></div>
          <div style={abs({ left: '34px', top: '70px', width: '14px', bottom: '60px', borderRadius: '8px', background: 'rgba(255,255,255,.55)' })}></div>
          <div style={abs({ left: '58px', top: '90px', width: '5px', bottom: '120px', borderRadius: '4px', background: 'rgba(255,255,255,.4)' })}></div>
        </>
      );
    case 'postcard':
      return (
        <>
          <p style={abs({ top: '18px', left: 0, right: 0, margin: 0, textAlign: 'center', fontFamily: "'Instrument Serif', Georgia, serif", fontSize: '22px', letterSpacing: '8px', color: '#7d6748' })}>POST CARD</p>
          <div style={abs({ left: '50%', top: '64px', bottom: '30px', width: '1.5px', background: '#b59c74' })}></div>
          <div style={abs({ top: '56px', right: '26px', width: '74px', height: '88px', boxSizing: 'border-box', background: '#f6ecd6', padding: '6px', border: '3px dotted #d9c6a0', transform: 'rotate(3deg)', boxShadow: '0 1px 2px rgba(90,60,20,.25)' })}>
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, #f0b48a 0 40%, rgba(0,0,0,0) 40%), linear-gradient(200deg, #6f9a8b 0 58%, #c96f5a 58%)', position: 'relative' }}>
              <div style={abs({ bottom: '6px', left: 0, right: 0, textAlign: 'center', fontFamily: "'Instrument Serif', Georgia, serif", fontSize: '13px', color: '#fff' })}>5c</div>
            </div>
          </div>
          <div style={abs({ top: '72px', right: '84px', width: '66px', height: '66px', borderRadius: '50%', border: '2px solid rgba(70,50,40,.45)' })}></div>
          <div style={abs({ top: '88px', right: '150px', width: '84px', height: '34px', background: 'repeating-linear-gradient(180deg, rgba(70,50,40,.4) 0 2px, rgba(0,0,0,0) 2px 11px)' })}></div>
          <div style={postLine('196px')}></div>
          <div style={postLine('236px')}></div>
          <div style={postLine('276px')}></div>
        </>
      );
    case 'journal':
      return (
        <>
          <div style={abs({ top: 0, bottom: 0, left: '56px', width: '1.5px', background: '#e8a4a4' })}></div>
          <div style={abs({ top: '-6px', left: '34px', width: '110px', height: '30px', background: 'repeating-linear-gradient(45deg, rgba(255,180,200,.78) 0 8px, rgba(255,214,226,.78) 8px 16px)', transform: 'rotate(-6deg)', boxShadow: '0 1px 2px rgba(0,0,0,.1)' })}></div>
          <div style={abs({ top: '2px', right: '28px', width: '96px', height: '28px', background: 'rgba(184,214,180,.8)', transform: 'rotate(5deg)', boxShadow: '0 1px 2px rgba(0,0,0,.1)' })}></div>
          <p style={abs({ top: '44px', right: '30px', margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '20px', color: '#9a8a78' })}>date ______</p>
        </>
      );
    default:
      return null;
  }
}

export function ObjectBelow({ id, photo, onPickPhoto }) {
  if (id === 'mirror') {
    return (
      <>
        <div aria-hidden="true" style={{ width: '26px', height: '54px', marginTop: '-4px', background: 'linear-gradient(90deg, #a8833a, #f0d27a 45%, #a8833a)' }}></div>
        <div aria-hidden="true" style={{ width: '210px', height: '26px', marginTop: '-2px', borderRadius: '50%', background: 'linear-gradient(180deg, #f0d27a, #a8833a)', boxShadow: '0 10px 14px rgba(60,40,20,.25)' }}></div>
      </>
    );
  }
  if (id === 'laptop') {
    return (
      <>
        <div aria-hidden="true" style={{ width: '520px', height: '8px', background: 'linear-gradient(180deg, #2b2c30, #55575c)', borderRadius: '0 0 4px 4px' }}></div>
        <div aria-hidden="true" style={{ width: '584px', height: '18px', marginTop: '-1px', background: 'linear-gradient(180deg, #e9eaed 0%, #cdd0d5 45%, #9fa3aa 100%)', borderRadius: '3px 3px 20px 20px', display: 'flex', justifyContent: 'center', boxShadow: '0 12px 18px rgba(60,40,20,.2), inset 0 1px 0 #fff' }}></div>
      </>
    );
  }
  if (id === 'album') {
    return (
      <label style={{ position: 'relative', marginTop: '18px', height: '44px', display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '0 20px', borderRadius: '22px', background: '#fffdf8', border: '1px solid #d9ccb6', boxShadow: '0 2px 6px rgba(60,40,20,.1)', fontSize: '12px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#3a2e24', cursor: 'pointer' }}>
        <input id="photo-input" type="file" accept="image/*" onChange={onPickPhoto} aria-label="Add your own photo to the album" style={abs({ inset: 0, opacity: 0, cursor: 'pointer' })} />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="12" cy="12" r="3.5"></circle><path d="M8 5l1.5-2h5L16 5"></path></svg>
        {photo ? 'change photo' : 'add your photo'}
      </label>
    );
  }
  if (id === 'suitcase') {
    const wheel = { width: '26px', height: '18px', background: '#3a3434', borderRadius: '0 0 10px 10px' };
    return (
      <div aria-hidden="true" style={{ width: '300px', display: 'flex', justifyContent: 'space-between' }}>
        <div style={wheel}></div>
        <div style={wheel}></div>
      </div>
    );
  }
  return null;
}
