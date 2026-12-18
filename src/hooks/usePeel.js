import { useRef, useState } from 'react';

// Position of a pointer event in the 1200 × 840 board's own coordinates (scale from useScale).
export const rootPos = (e, scale) => {
  const root = e.currentTarget.closest('[data-root]');
  const r = root.getBoundingClientRect();
  return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale };
};

// Peel geometry for the sticker being peeled: fold angle (snapped to 45°) and fold-line position.
export const peelView = (peel, k) => {
  if (!peel || peel.k !== k) { return { th: 0, xf: 184 }; }
  const rad = peel.th * Math.PI / 180;
  const ex = 65 * (Math.abs(Math.cos(rad)) + Math.abs(Math.sin(rad)));
  return { th: peel.th, xf: Math.round((92 + ex - peel.p * 2 * ex) * 10) / 10 };
};

// Drag-to-peel on the sticker sheet. onPop(k, g) is called when a sticker comes off.
export default function usePeel(asmr, onPop, scale) {
  const [peel, setPeel] = useState(null);
  const drag = useRef(null);
  const frame = useRef(null);

  const popOff = (k, g) => {
    setPeel(null);
    onPop(k, g);
  };

  // Keyboard activation (Enter/Space) peels straight off.
  const key = (e, k) => {
    if (e.detail !== 0) { return; }
    const g = rootPos(e, scale);
    popOff(k, g);
  };

  // tapPeels: false on tablet and phone, where only a drag peels (a tap just lets go).
  const down = (e, k, tapPeels = true) => {
    e.preventDefault();
    const el = e.currentTarget;
    const box = el.querySelector('.pbox').getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const ang = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
    const th = Math.round(ang / 45) * 45;
    const rad = th * Math.PI / 180;
    if (el.setPointerCapture) { el.setPointerCapture(e.pointerId); }
    asmr.peelStart();
    asmr.peelLevel(0.08);
    drag.current = { k: k, th: th, sx: e.clientX, sy: e.clientY, ks: box.width / 130, ex: 65 * (Math.abs(Math.cos(rad)) + Math.abs(Math.sin(rad))), moved: false, tap: tapPeels, el: el };
    setPeel({ k: k, th: th, p: 0.04 });
  };

  const move = (e, k) => {
    const pd = drag.current;
    if (!pd || pd.k !== k || pd.anim) { return; }
    const d = Math.hypot(e.clientX - pd.sx, e.clientY - pd.sy) / pd.ks;
    const p = Math.min(1, 0.04 + d / (2 * pd.ex * 1.25));
    if (d > 4) { pd.moved = true; }
    if (p >= 0.72) {
      const g = rootPos(e, scale);
      pd.anim = true;
      const t0 = performance.now();
      const step = (t) => {
        const u = Math.min(1, (t - t0) / 320);
        const q = p + (1 - p) * (1 - Math.pow(1 - u, 2));
        if (u < 1) { asmr.peelLevel(0.7 + u * 0.3); setPeel({ k: k, th: pd.th, p: q }); requestAnimationFrame(step); }
        else { drag.current = null; popOff(k, g); }
      };
      requestAnimationFrame(step);
      return;
    }
    const sp = Math.min(1, Math.abs(p - (pd.p || 0)) * 14);
    asmr.peelLevel(0.15 + sp * 0.85);
    pd.p = p;
    if (frame.current) { return; }
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      if (drag.current) { setPeel({ k: k, th: pd.th, p: pd.p }); }
    });
  };

  const up = (e, k) => {
    const pd = drag.current;
    if (!pd || pd.k !== k || pd.anim) { return; }
    const g = rootPos(e, scale);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const from = pd.p || 0.04;
    const toCarry = !pd.moved && pd.tap;
    if (reduce) {
      drag.current = null;
      if (toCarry) { popOff(k, g); } else { asmr.peelStop(); setPeel(null); }
      return;
    }
    pd.anim = true;
    const t0 = performance.now();
    const dur = toCarry ? 900 : 260;
    const to = toCarry ? 1 : 0;
    const step = (t) => {
      const u = Math.min(1, (t - t0) / dur);
      const ease = toCarry ? (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2) : (1 - Math.pow(1 - u, 3));
      const p = from + (to - from) * ease;
      if (u < 1) {
        if (toCarry) { asmr.peelLevel(0.2 + ease * 0.8); } else { asmr.peelLevel(0.05); }
        setPeel({ k: k, th: pd.th, p: p });
        requestAnimationFrame(step);
      } else {
        drag.current = null;
        if (toCarry) { popOff(k, g); } else { asmr.peelStop(); setPeel(null); }
      }
    };
    requestAnimationFrame(step);
  };

  return { peel, key, down, move, up };
}
