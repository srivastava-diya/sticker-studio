import { useRef } from 'react';

// PNG / JPG download and share, using html-to-image (loaded from public/assets/lib in index.html).
// Sharing never falls back to a download when you just close the share sheet. Phones only allow
// the share sheet shortly after a tap, and making the image can take longer: then the image is
// kept ready and the next tap on share (within 30 s) opens the sheet straight away.
const READY_MS = 30000;

export default function useExport(objId, say, clearSel) {
  const ready = useRef(null);
  const download = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const shareFile = (file, blob, offer) => navigator.share({ files: [file], title: 'my sticker studio' })
    .then(() => { ready.current = null; say('shared ♡'); })
    .catch((err) => {
      const why = err && err.name;
      if (why === 'AbortError') { ready.current = null; say('share cancelled'); return; }
      if (why === 'NotAllowedError') { ready.current = { file: file, obj: objId, t: Date.now() }; say('ready, tap share again'); return; }
      ready.current = null;
      offer(blob, 'png');
    });

  return (e, mode) => {
    const r = ready.current;
    if (mode === 'share' && r && r.obj === objId && Date.now() - r.t < READY_MS) {
      // Straight from the tap, so the phone lets the share sheet open.
      shareFile(r.file, r.file, () => say("couldn't share this one, try again"));
      return;
    }
    ready.current = null;
    const root = e.currentTarget.closest('[data-root]');
    const node = root ? root.querySelector('.paper') : null;
    const lib = window.htmlToImage;
    if (!node || !lib) { say('saving isn\'t available here'); return; }
    const name = 'sticker-studio-' + objId;
    clearSel();
    const opts = {
      pixelRatio: 2,
      backgroundColor: '#fbf8f2',
      filter: (n) => !(n.classList && (n.classList.contains('nocap') || n.classList.contains('hint')))
    };
    const wait = new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const toBlob = (type) => lib.toCanvas(node, opts).then((c) => new Promise((res, rej) => {
      c.toBlob((bl) => (bl ? res(bl) : rej(new Error('empty'))), type, 0.92);
    }));
    const offer = (blob, ext) => {
      download(blob, name + '.' + ext);
      say('downloaded ' + ext);
    };
    say(mode === 'share' ? 'getting it ready…' : 'preparing…');
    wait.then(() => {
      if (mode === 'png') { return toBlob('image/png').then((bl) => offer(bl, 'png')); }
      if (mode === 'jpeg') { return toBlob('image/jpeg').then((bl) => offer(bl, 'jpg')); }
      return toBlob('image/png').then((blob) => {
        const file = new File([blob], name + '.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          return shareFile(file, blob, offer);
        }
        if (navigator.clipboard && window.ClipboardItem) {
          return navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })])
            .then(() => say('copied! paste it anywhere'))
            .catch(() => offer(blob, 'png'));
        }
        return offer(blob, 'png');
      });
    }).catch(() => { say('couldn\'t save this one, try again'); });
  };
}
