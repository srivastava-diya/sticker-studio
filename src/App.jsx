import { useRef, useState } from 'react';
import Header from './components/Header.jsx';
import ObjectList from './components/ObjectList.jsx';
import Stage from './components/Stage.jsx';
import EnvelopeGrid from './components/EnvelopeGrid.jsx';
import EditBar from './components/EditBar.jsx';
import ExportBar from './components/ExportBar.jsx';
import { EditPill, PhoneTray, TabletBar } from './components/MobileBars.jsx';
import StickerSheet, { CarriedSticker } from './components/StickerSheet.jsx';
import { counters, loadSaved, photoToDataUrl, useAutosave } from './hooks/useSaved.js';
import useHistory from './hooks/useHistory.js';
import useAsmr from './hooks/useAsmr.js';
import usePeel, { rootPos } from './hooks/usePeel.js';
import useExport from './hooks/useExport.js';
import useScale from './hooks/useScale.js';
import useVisitors from './hooks/useVisitors.js';
import { DEFS, PACKS, THEMES } from './data/packs.js';
import { OBJECTS, seed, emptyTexts, lowerName } from './data/objects.js';

const SIZE = 64; // base sticker size in px
const TITLE_W = 720; // natural width of the letter-sticker title; narrow phones shrink it to fit
const FINISHES = ['matte', 'glitter'];
// Sticker scale limits, shared by the − / + buttons, the corner handles and the wheel.
const MIN_S = 0.5;
const MAX_S = 2.2;
const clampS = (v) => Math.max(MIN_S, Math.min(MAX_S, v));

export default function App() {
  // What you had last time in this browser (read once), or null.
  const [saved] = useState(loadSaved);
  const { placed, setPlaced, update, record: recordNow, snapshot, recordFrom, undo, redo } = useHistory(() => (saved ? { ...seed(), ...saved.placed } : seed()));
  const [cur, setCur] = useState((saved && saved.cur) || 'journal');
  const [dragging, setDragging] = useState(null);
  const [rotating, setRotating] = useState(null);
  const [resizing, setResizing] = useState(null);
  const [texts, setTexts] = useState(() => ({ ...emptyTexts(), ...(saved ? saved.texts : {}) }));
  const [writing, setWriting] = useState(false);
  const [photo, setPhoto] = useState((saved && saved.photo) || null);
  const [pack, setPack] = useState((saved && saved.pack) || 'pink');
  const [finish, setFinish] = useState((saved && saved.finish) || 'matte');
  const [sel, setSel] = useState(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetClosing, setSheetClosing] = useState(false);
  const [peeledK, setPeeledK] = useState(null);
  const [carrying, setCarrying] = useState(null);
  const [ghost, setGhost] = useState({ x: 0, y: 0 });
  const [toast, setToast] = useState(null);

  const drag = useRef(null);
  const rotDrag = useRef(null);
  const rotFrame = useRef(null);
  const rszDrag = useRef(null);
  const rszFrame = useRef(null);
  const wheelRsz = useRef(null);
  const [start] = useState(() => counters(placed, 100, 10));
  const z = useRef(start.z);
  const uid = useRef(start.uid);
  const closeT = useRef(null);
  const toastT = useRef(null);

  const asmr = useAsmr(saved ? saved.sound : null);
  useAutosave({ placed, cur, texts, pack, finish, photo, sound: asmr.sound });
  const visitors = useVisitors();
  const { layout, scale, width: boardW } = useScale();

  const say = (msg) => {
    if (toastT.current) { clearTimeout(toastT.current); }
    setToast(msg);
    toastT.current = setTimeout(() => { toastT.current = null; setToast(null); }, 2600);
  };
  // A wheel / pinch resize becomes one undo step once it goes quiet; any other change saves it first.
  const flushWheel = () => {
    const w = wheelRsz.current;
    if (!w) { return; }
    clearTimeout(w.t);
    wheelRsz.current = null;
    if (w.changed()) { recordFrom(w.snap); }
  };
  const record = () => { flushWheel(); recordNow(); };
  const scaleOf = (objId, id) => { const q = (snapshot()[objId] || []).find((x) => x.id === id); return q ? (q.s || 1) : 1; };
  const setScaleOf = (objId, id, v) => update(objId, (arr) => arr.map((q) => (q.id === id ? Object.assign({}, q, { s: v }) : q)));

  const exportImg = useExport(cur, say, () => setSel(null));

  // A sticker came off the sheet: it follows the cursor, the sheet fades out after ~1 s.
  const popOff = (k, g) => {
    asmr.popSound();
    if (closeT.current) { clearTimeout(closeT.current); }
    setCarrying(k);
    setGhost(g);
    setSheetClosing(true);
    setPeeledK(k);
    closeT.current = setTimeout(() => {
      closeT.current = null;
      setSheetOpen(false);
      setSheetClosing(false);
      setPeeledK(null);
    }, 1000);
  };
  const peelApi = usePeel(asmr, popOff, scale);

  const obj = OBJECTS.find((o) => o.id === cur);
  const list = placed[cur] || [];
  const objLower = lowerName(obj.name);
  // Wide windows: the header and side columns grow (CSS zoom) and the packs go to 5 columns
  // (3 rows), which frees the height they need. t is 0 at 1200 px wide and 1 from 1700 px.
  const t = Math.min(1, Math.max(0, (boardW - 1200) / 500));
  const zk = Math.round((1 + 0.28 * t) * 100) / 100;
  const packCols = boardW >= 1400 ? 5 : 3;
  const asideBaseW = packCols === 5 ? 410 : 250;
  const asideZ = packCols === 5 ? zk : 1;
  const listZ = Math.min(zk, 1.25);
  // Room for the object: the board width minus padding, gaps, the two side columns and a margin.
  const room = boardW - 112 - 48 - 112 * listZ - asideBaseW * asideZ - 68;
  const fit = Math.round(Math.min(1.6, room / (obj.fw || obj.w), 560 / (obj.fh || obj.h)) * 1000) / 1000;

  // Placed sticker interactions: drag to move, rotate handle, double-click to remove.
  const stickerHandlers = {
    down: (e, p) => {
      e.preventDefault();
      e.stopPropagation();
      const el = e.currentTarget;
      const surf = el.closest('[data-surface]').getBoundingClientRect();
      if (el.setPointerCapture) { el.setPointerCapture(e.pointerId); }
      record();
      drag.current = { id: p.id, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y, w: surf.width, h: surf.height };
      z.current += 1;
      const top = z.current;
      update(cur, (arr) => arr.map((q) => (q.id === p.id ? Object.assign({}, q, { z: top }) : q)));
      setDragging(p.id);
      setSel(p.id);
    },
    move: (e, p) => {
      const dd = drag.current;
      if (!dd || dd.id !== p.id) { return; }
      const nx = Math.max(-20, Math.min(120, dd.ox + ((e.clientX - dd.sx) / dd.w) * 100));
      const ny = Math.max(-20, Math.min(120, dd.oy + ((e.clientY - dd.sy) / dd.h) * 100));
      update(cur, (arr) => arr.map((q) => (q.id === p.id ? Object.assign({}, q, { x: nx, y: ny }) : q)));
    },
    up: () => {
      drag.current = null;
      setDragging(null);
    },
    remove: (p) => {
      record();
      update(cur, (arr) => arr.filter((q) => q.id !== p.id));
      setSel(null);
    },
    rotDown: (e, p) => {
      e.stopPropagation();
      e.preventDefault();
      const el = e.currentTarget;
      const btn = el.closest('.stk');
      const r = btn.getBoundingClientRect();
      if (el.setPointerCapture) { el.setPointerCapture(e.pointerId); }
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const a0 = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
      record();
      rotDrag.current = { id: p.id, cx: cx, cy: cy, last: a0, rot: p.rot };
      setRotating(p.id);
    },
    rotMove: (e, p) => {
      const rd = rotDrag.current;
      if (!rd || rd.id !== p.id) { return; }
      e.stopPropagation();
      const a = Math.atan2(e.clientY - rd.cy, e.clientX - rd.cx) * 180 / Math.PI;
      let d = a - rd.last;
      if (d > 180) { d -= 360; }
      if (d < -180) { d += 360; }
      rd.last = a;
      rd.rot += d;
      let out = Math.round(rd.rot * 10) / 10;
      if (e.shiftKey) { out = Math.round(rd.rot / 15) * 15; }
      if (rotFrame.current) { return; }
      const shift = e.shiftKey;
      rotFrame.current = requestAnimationFrame(() => {
        rotFrame.current = null;
        const rr = rotDrag.current;
        const cur2 = rr ? (shift ? Math.round(rr.rot / 15) * 15 : Math.round(rr.rot * 10) / 10) : out;
        update(cur, (arr) => arr.map((q) => (q.id === p.id ? Object.assign({}, q, { rot: cur2 }) : q)));
      });
    },
    rotUp: (e) => { e.stopPropagation(); rotDrag.current = null; setRotating(null); },
    // Corner handles: scale from the centre by the ratio of pointer distances to the centre.
    // Distances are in board units (screen px ÷ the fit-to-window scale).
    rszDown: (e, p) => {
      e.stopPropagation();
      e.preventDefault();
      const el = e.currentTarget;
      const r = el.closest('.stk').getBoundingClientRect();
      if (el.setPointerCapture) { el.setPointerCapture(e.pointerId); }
      flushWheel();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const d0 = Math.max(1, Math.hypot(e.clientX - cx, e.clientY - cy) / scale);
      rszDrag.current = { id: p.id, obj: cur, cx: cx, cy: cy, d0: d0, s0: p.s || 1, s: p.s || 1, snap: snapshot() };
      setResizing(p.id);
    },
    rszMove: (e, p) => {
      const rd = rszDrag.current;
      if (!rd || rd.id !== p.id) { return; }
      e.stopPropagation();
      const d = Math.hypot(e.clientX - rd.cx, e.clientY - rd.cy) / scale;
      rd.s = clampS(Math.round(rd.s0 * (d / rd.d0) * 100) / 100);
      if (rszFrame.current) { return; }
      rszFrame.current = requestAnimationFrame(() => {
        rszFrame.current = null;
        const rr = rszDrag.current;
        if (rr) { setScaleOf(rr.obj, rr.id, rr.s); }
      });
    },
    rszUp: (e) => {
      e.stopPropagation();
      const rd = rszDrag.current;
      rszDrag.current = null;
      if (rszFrame.current) { cancelAnimationFrame(rszFrame.current); rszFrame.current = null; }
      if (rd) {
        setScaleOf(rd.obj, rd.id, rd.s);
        if (rd.s !== rd.s0) { recordFrom(rd.snap); }
      }
      setResizing(null);
    },
    // Wheel or trackpad pinch (ctrlKey) over the selected sticker: small steps, same limits.
    wheel: (e, p) => {
      e.preventDefault();
      e.stopPropagation();
      let w = wheelRsz.current;
      if (!w || w.id !== p.id || w.obj !== cur) {
        flushWheel();
        const s0 = scaleOf(cur, p.id);
        const objId = cur;
        w = { id: p.id, obj: objId, s0: s0, s: s0, snap: snapshot(), t: null };
        w.changed = () => scaleOf(objId, w.id) !== w.s0;
        wheelRsz.current = w;
      }
      const k = e.ctrlKey ? 0.01 : 0.0015;
      w.s = clampS(w.s * Math.exp(-Math.max(-100, Math.min(100, e.deltaY)) * k));
      setScaleOf(w.obj, w.id, Math.round(w.s * 1000) / 1000);
      clearTimeout(w.t);
      w.t = setTimeout(flushWheel, 400);
    },
  };

  const selItem = list.find((q) => q.id === sel) || null;
  const editSel = (fn) => {
    record();
    update(cur, (arr) => arr.map((q) => (q.id === sel ? Object.assign({}, q, fn(q)) : q)));
  };
  const editActions = {
    shrink: () => { editSel((q) => ({ s: Math.max(MIN_S, Math.round(((q.s || 1) - 0.15) * 100) / 100) })); },
    grow: () => { editSel((q) => ({ s: Math.min(MAX_S, Math.round(((q.s || 1) + 0.15) * 100) / 100) })); },
    flip: () => { editSel((q) => ({ flip: !q.flip })); },
    rotL: () => { editSel((q) => ({ rot: Math.round(q.rot) - 15 })); },
    rotR: () => { editSel((q) => ({ rot: Math.round(q.rot) + 15 })); },
    cycleFinish: () => { editSel((q) => ({ finish: FINISHES[(FINISHES.indexOf(q.finish === 'glitter' ? 'glitter' : 'matte') + 1) % 2] })); },
    // Like the original, removing from the edit bar is not recorded as its own undo step.
    removeSel: () => { flushWheel(); update(cur, (arr) => arr.filter((q) => q.id !== sel)); setSel(null); },
    undo: () => { flushWheel(); if (undo()) { setSel(null); } },
    redo: () => { flushWheel(); if (redo()) { setSel(null); } },
    peelAll: () => { record(); update(cur, () => []); setSel(null); },
    resetAll: () => {
      record();
      drag.current = null;
      setPlaced(seed());
      setDragging(null);
      setTexts(emptyTexts());
      setWriting(false);
      setPhoto(null);
      setSel(null);
      setSheetOpen(false);
      setCarrying(null);
    },
  };

  const onKey = (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'TEXTAREA' || tag === 'INPUT') { return; }
    if (!(e.ctrlKey || e.metaKey)) { return; }
    const k = (e.key || '').toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); editActions.undo(); }
    else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); editActions.redo(); }
  };

  const pickObject = (id) => {
    drag.current = null;
    setCur(id);
    setDragging(null);
    setSel(null);
    setCarrying(null);
  };

  const openPack = (id) => {
    setPack(id);
    setSheetOpen(true);
    setCarrying(null);
  };

  const closeSheet = () => {
    if (closeT.current) { clearTimeout(closeT.current); closeT.current = null; }
    setSheetOpen(false);
    setSheetClosing(false);
    setPeeledK(null);
  };

  // Stick the carried sticker at a screen point if that's on the object, else put it back.
  const carryDropAt = (cx, cy, el) => {
    const surf = el.closest('[data-root]').querySelector('[data-surface]');
    const r = surf ? surf.getBoundingClientRect() : null;
    if (r && cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom) {
      uid.current += 1;
      z.current += 1;
      const st = { id: 'n' + uid.current, kind: carrying, x: ((cx - r.left) / r.width) * 100, y: ((cy - r.top) / r.height) * 100, rot: Math.round(-12 + Math.random() * 24), z: z.current, s: 1, flip: false, finish: finish };
      record();
      update(cur, (arr) => arr.concat([st]));
      asmr.stickSound();
      setCarrying(null);
      setSel(st.id);
    } else {
      setCarrying(null);
    }
  };
  const carryDrop = (e) => carryDropAt(e.clientX, e.clientY, e.currentTarget);

  const pickPhoto = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) { return; }
    e.target.value = '';
    // Kept as a smaller JPEG so it can be saved with the rest of your work.
    photoToDataUrl(f).then(setPhoto).catch(() => say('couldn\'t open that photo'));
  };

  const ink = {
    text: texts[cur] || '',
    writing: writing,
    onChange: (e) => { const t = Object.assign({}, texts); t[cur] = e.target.value; setTexts(t); },
    onFocus: () => { setWriting(true); },
    onBlur: () => { setWriting(false); },
  };

  const n = list.length;
  const countLabel = n + (n === 1 ? ' sticker on the ' : ' stickers on the ') + objLower;
  const openPk = PACKS.find((pk) => pk.id === pack) || PACKS[0];
  const selInfo = selItem
    ? { name: DEFS[selItem.kind].name.toLowerCase(), finish: selItem.finish || 'matte', rot: (((Math.round(selItem.rot) % 360) + 360) % 360) + '°', pct: Math.round((selItem.s || 1) * 100) + '%' }
    : null;

  const sheetVariant = layout === 'desktop' ? 'desktop' : (layout === 'tablet' ? 'tablet' : 'phone');
  // Wider phones (Android, ~412 px) follow the Android board: a slightly larger title and sheet stickers.
  const widePhone = layout === 'phone' && boardW >= 405;
  const overlays = (
    <>
      {sheetOpen && (
        <StickerSheet
          variant={sheetVariant}
          pickZoom={layout === 'phone' ? (widePhone ? 0.8 : 0.74) : 1}
          pack={openPk}
          theme={THEMES[openPk.id]}
          closing={sheetClosing}
          peeledK={peeledK}
          finish={finish}
          onFinish={setFinish}
          objLower={objLower}
          peel={peelApi.peel}
          peelApi={peelApi}
          onClose={closeSheet}
        />
      )}
      {carrying && (
        <CarriedSticker
          kind={carrying}
          glitter={finish === 'glitter'}
          gx={ghost.x}
          gy={ghost.y}
          size={SIZE}
          objLower={objLower}
          touch={layout !== 'desktop'}
          onMove={(e) => setGhost(rootPos(e, scale))}
          onDrop={carryDrop}
          onGhost={setGhost}
          onDropAt={carryDropAt}
        />
      )}
    </>
  );
  // A small line centred in the page's bottom margin; hidden until the count arrives.
  const visitorLine = (bottom, size) => visitors !== null && (
    <p style={{ position: 'absolute', left: 0, right: 0, bottom: bottom, margin: 0, textAlign: 'center', fontSize: size + 'px', lineHeight: 1, letterSpacing: '1px', color: '#6b5d4f', opacity: 0.75, pointerEvents: 'none' }}>
      {visitors.toLocaleString() + (visitors === 1 ? ' visitor' : ' visitors')}
    </p>
  );
  const stageProps = {
    obj: obj,
    list: list,
    size: SIZE,
    sel: sel,
    dragging: dragging,
    rotating: rotating,
    resizing: resizing,
    stickerHandlers: stickerHandlers,
    ink: ink,
    photo: photo,
    onPickPhoto: pickPhoto,
    onDeselect: () => { if (sel) { setSel(null); } },
  };

  if (layout !== 'desktop') {
    // Tablet (iPad board) and phone (iPhone / Android boards): the page fills the screen at real size.
    const phone = layout === 'phone';
    const pad = phone ? (widePhone ? [26, 16, 22] : [22, 14, 26]) : [34, 32, 30];
    // Margins the object keeps inside the mat, taken from each board's fit rule.
    const room = phone ? (widePhone ? [30, 18] : [35, 17]) : [56, 60];
    return (
      <div data-root tabIndex={-1} onKeyDown={onKey} style={{ outline: 'none', position: 'fixed', inset: 0, height: '100dvh', overflow: 'hidden', boxSizing: 'border-box', padding: `calc(${pad[0]}px + env(safe-area-inset-top)) max(${pad[1]}px, env(safe-area-inset-right)) calc(${pad[2]}px + env(safe-area-inset-bottom)) max(${pad[1]}px, env(safe-area-inset-left))`, background: '#f7f1e6', fontFamily: "'DM Mono', ui-monospace, monospace", color: '#3a2e24', display: 'flex', flexDirection: 'column', gap: phone ? '10px' : '16px' }}>
        <Header variant={layout} titleZoom={phone ? Math.min(widePhone ? 0.53 : 0.5, Math.floor((boardW - 24) / TITLE_W * 1000) / 1000) : 0.92} countLabel={countLabel} sound={asmr.sound} onToggleSound={asmr.toggleSound} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: phone ? '10px' : '14px', flexGrow: 1, minHeight: 0 }}>
          <ObjectList variant={layout} current={cur} onPick={pickObject} />
          <Stage {...stageProps} room={room} touch>
            {selItem && !carrying && <EditPill act={editActions} btn={phone ? 40 : 44} />}
          </Stage>
          {phone
            ? <PhoneTray act={editActions} onOpen={openPack} onExport={exportImg} toast={toast} />
            : <TabletBar act={editActions} onOpen={openPack} onExport={exportImg} toast={toast} />}
        </div>
        {visitorLine(`calc(env(safe-area-inset-bottom) + ${Math.max(4, pad[2] / 2 - 5)}px)`, phone ? 10 : 11)}
        {overlays}
      </div>
    );
  }

  return (
    // Fit to window: a box the size of the scaled board, centred; the boardW × 840 board is scaled into it from the top left.
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', background: '#f7f1e6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ flex: 'none', width: boardW * scale + 'px', height: 840 * scale + 'px' }}>
    <div style={{ width: boardW + 'px', height: '840px', transform: `scale(${scale})`, transformOrigin: 'top left' }}>
    <div data-root tabIndex={-1} onKeyDown={onKey} style={{ outline: 'none', position: 'relative', width: boardW + 'px', height: '840px', boxSizing: 'border-box', padding: `${48 - 24 * t}px 56px ${48 - 12 * t}px`, background: '#f7f1e6', fontFamily: "'DM Mono', ui-monospace, monospace", color: '#3a2e24', display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div style={{ zoom: zk }}>
        <Header countLabel={countLabel} sound={asmr.sound} onToggleSound={asmr.toggleSound} />
      </div>

      <div style={{ display: 'flex', gap: '24px', flexGrow: 1, minHeight: 0 }}>
        <div style={{ zoom: listZ, flexShrink: 0 }}>
          <ObjectList current={cur} onPick={pickObject} />
        </div>
        <Stage {...stageProps} fit={fit} />
        <aside aria-label="Sticker packs" style={{ zoom: asideZ, width: asideBaseW + 'px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <EnvelopeGrid cols={packCols} onOpen={openPack} />
          <EditBar sel={selInfo} act={editActions} />
          <ExportBar toast={toast} onExport={exportImg} />
        </aside>
      </div>

      {visitorLine((48 - 12 * t) / 2 - 6 + 'px', 12)}
      {overlays}
    </div>
    </div>
    </div>
    </div>
  );
}
