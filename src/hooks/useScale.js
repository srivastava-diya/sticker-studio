import { useEffect, useState } from 'react';

// Which layout to show, and for desktop how to fit the 840 px tall board in the window.
// - desktop (≥ 1100 px wide): the board is scaled to fit; on wider windows it grows sideways (up to
//   MAX_W) instead of leaving empty bands, and the stage in the middle takes the extra width.
//   Landscape screens from 1000 px wide (e.g. a 1024×768 tablet) get it too.
// - tablet (700–1099 px, portrait) and phone (< 700 px): the page fills the screen at its real size (scale 1).
const BASE_W = 1200;
const BASE_H = 840;
const MAX_W = 1800;

const measure = () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w < 700) { return { layout: 'phone', scale: 1, width: w, height: h }; }
  if (w < 1100 && !(w >= 1000 && w > h)) { return { layout: 'tablet', scale: 1, width: w, height: h }; }
  const scale = Math.min(w / BASE_W, h / BASE_H);
  const width = Math.round(Math.min(MAX_W, Math.max(BASE_W, w / scale)));
  return { layout: 'desktop', scale, width, height: BASE_H };
};

export default function useScale() {
  const [size, setSize] = useState(measure);
  useEffect(() => {
    const onResize = () => setSize(measure());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}
