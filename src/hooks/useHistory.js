import { useRef, useState } from 'react';

// Placed stickers per object, with undo/redo (80 steps), same rules as the original record/undo/redo.
export default function useHistory(init) {
  const [placed, setPlacedState] = useState(init);
  const ref = useRef(placed);
  const past = useRef([]);
  const future = useRef([]);

  const setPlaced = (v) => {
    ref.current = v;
    setPlacedState(v);
  };

  const update = (objId, fn) => {
    const next = Object.assign({}, ref.current);
    next[objId] = fn(next[objId] || []);
    setPlaced(next);
  };

  const record = () => {
    past.current.push(ref.current);
    if (past.current.length > 80) { past.current.shift(); }
    future.current = [];
  };

  // Returns true when something changed (the caller then clears the selection).
  const undo = () => {
    const now = JSON.stringify(ref.current);
    while (past.current.length) {
      const prev = past.current.pop();
      if (JSON.stringify(prev) !== now) {
        future.current.push(ref.current);
        setPlaced(prev);
        return true;
      }
    }
    return false;
  };

  const redo = () => {
    if (!future.current.length) { return false; }
    past.current.push(ref.current);
    setPlaced(future.current.pop());
    return true;
  };

  return { placed, setPlaced, update, record, undo, redo };
}
