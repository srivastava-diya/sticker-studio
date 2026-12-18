import { useEffect, useState } from 'react';

// Fits the 840 px tall board inside the window, updated on resize. On windows wider than
// 1200 × 840 the board grows sideways (up to MAX_W) instead of leaving empty bands, and the
// stage in the middle takes up the extra width.
const BASE_W = 1200;
const BASE_H = 840;
const MAX_W = 1800;

const fit = () => {
  const scale = Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H);
  const width = Math.round(Math.min(MAX_W, Math.max(BASE_W, window.innerWidth / scale)));
  return { scale, width };
};

export default function useScale() {
  const [size, setSize] = useState(fit);
  useEffect(() => {
    const onResize = () => setSize(fit());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}
