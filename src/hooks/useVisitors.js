import { useEffect, useState } from 'react';

// Each browser is counted once: the first visit adds one, later visits only read the count.
// If the count can't be reached (for example on the local dev server) it stays null and nothing shows.
const SEEN = 'sticker-studio:counted';
let request = null;

const fetchCount = () => {
  let seen = false;
  try { seen = localStorage.getItem(SEEN) === '1'; } catch (e) { /* private mode: just read */ seen = true; }
  return fetch('/api/visits', { method: seen ? 'GET' : 'POST' })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('no count'))))
    .then((d) => {
      if (!seen) { try { localStorage.setItem(SEEN, '1'); } catch (e) { /* ignore */ } }
      return typeof d.count === 'number' ? d.count : null;
    })
    .catch(() => null);
};

export default function useVisitors() {
  const [count, setCount] = useState(null);
  useEffect(() => {
    let live = true;
    // One request per page load, even when React runs effects twice in development.
    if (!request) { request = fetchCount(); }
    request.then((c) => { if (live) { setCount(c); } });
    return () => { live = false; };
  }, []);
  return count;
}
