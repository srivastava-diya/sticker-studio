// PNG / JPG download and share, using html-to-image (loaded from public/assets/lib in index.html).
export default function useExport(objId, say, clearSel) {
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

  return (e, mode) => {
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
          return navigator.share({ files: [file], title: 'my sticker studio' }).then(() => say('shared ♡')).catch(() => offer(blob, 'png'));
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
