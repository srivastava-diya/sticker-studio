import { useEffect, useRef } from 'react';
import { OBJECTS } from '../data/objects.js';
import { DEFS, PACKS } from '../data/packs.js';

// Saves your work in this browser (localStorage) so you can pick up where you left off: the
// stickers on every object, which object is open, the writing, the pack and finish, the asmr
// switch and the album photo. Undo history and the current selection are not kept.
const KEY = 'sticker-studio:v1';
const SAVE_MS = 300;

const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v) => typeof v === 'number' && Number.isFinite(v);

// A sticker is kept only if its kind still exists and its numbers make sense.
const cleanSticker = (p) => {
  if (!isObj(p) || typeof p.id !== 'string' || !DEFS[p.kind] || !num(p.x) || !num(p.y)) { return null; }
  return {
    id: p.id, kind: p.kind, x: p.x, y: p.y,
    rot: num(p.rot) ? p.rot : 0, z: num(p.z) ? p.z : 1,
    ...(num(p.s) ? { s: p.s } : {}),
    ...(typeof p.flip === 'boolean' ? { flip: p.flip } : {}),
    ...(p.finish === 'glitter' || p.finish === 'matte' ? { finish: p.finish } : {}),
  };
};

// Reads what was saved, or null when there's nothing usable. Anything unknown is dropped.
export function loadSaved() {
  let raw;
  try { raw = JSON.parse(window.localStorage.getItem(KEY)); } catch { return null; }
  if (!isObj(raw) || !isObj(raw.placed)) { return null; }
  const ids = new Set(OBJECTS.map((o) => o.id));
  const placed = {};
  Object.keys(raw.placed).forEach((k) => {
    if (ids.has(k) && Array.isArray(raw.placed[k])) { placed[k] = raw.placed[k].map(cleanSticker).filter(Boolean); }
  });
  const texts = {};
  if (isObj(raw.texts)) { Object.keys(raw.texts).forEach((k) => { if (typeof raw.texts[k] === 'string') { texts[k] = raw.texts[k]; } }); }
  return {
    placed,
    texts,
    cur: ids.has(raw.cur) ? raw.cur : null,
    pack: PACKS.some((p) => p.id === raw.pack) ? raw.pack : null,
    finish: raw.finish === 'glitter' || raw.finish === 'matte' ? raw.finish : null,
    sound: typeof raw.sound === 'boolean' ? raw.sound : null,
    photo: typeof raw.photo === 'string' && raw.photo.startsWith('data:image/') ? raw.photo : null,
  };
}

// The highest number used by your own stickers' ids ('n12') and the highest z, so new stickers
// carry on after them.
export function counters(placed, uid0, z0) {
  let uid = uid0;
  let z = z0;
  Object.values(placed).forEach((arr) => arr.forEach((p) => {
    const m = /^n(\d+)$/.exec(p.id);
    if (m) { uid = Math.max(uid, +m[1]); }
    z = Math.max(z, p.z || 0);
  }));
  return { uid, z };
}

const write = (data) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage full (usually a big photo): keep everything else.
    try { window.localStorage.setItem(KEY, JSON.stringify({ ...data, photo: null })); } catch { /* storage unavailable */ }
  }
};

// Saves `data` a moment after it stops changing, and straight away when the page is hidden or closed.
export function useAutosave(data) {
  const latest = useRef(data);
  latest.current = data;
  const timer = useRef(null);
  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { timer.current = null; write(latest.current); }, SAVE_MS);
  });
  useEffect(() => {
    const flush = () => {
      if (timer.current) { clearTimeout(timer.current); timer.current = null; write(latest.current); }
    };
    const onHide = () => { if (document.visibilityState === 'hidden') { flush(); } };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onHide);
    return () => { window.removeEventListener('pagehide', flush); document.removeEventListener('visibilitychange', onHide); };
  }, []);
}

// Turns a chosen photo into a smaller JPEG data URL (longest side 1400 px) that fits in storage.
export function photoToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
    img.src = url;
  });
}
