# Sticker studio

An aesthetic sticker simulation: pick an object, open a sticker pack, peel a sticker off its sheet and stick it anywhere.

## Screenshots

| | |
|---|---|
| ![Empty journal](docs/screenshots/1.png) | ![Sticker sheet mid-peel](docs/screenshots/2.png) |
| ![Decorated MacBook](docs/screenshots/3.png) | ![Decorated photo album](docs/screenshots/4.png) |

## Features

- 16 objects to decorate (journal page, parchment, postcard, photo album, notebook, MacBook, iPad, iPhone, suitcase, pencil case, vanity mirror, corkboard, steel trunk, passport cover, beach tote, mason jar), each with 3D shading.
- 15 themed sticker packs, opened as large sheets over a blurred background.
- Realistic peel: grab any edge or corner and pull, or tap to auto-peel.
- Move, rotate (Shift snaps to 15°), resize, flip, matte or glitter finish, remove.
- Undo / redo (Ctrl/⌘+Z, Ctrl/⌘+Shift+Z or Ctrl+Y), 80 steps.
- Cursive writing on the journal, parchment and postcard; your own photo in the album.
- ASMR peel, pop and stick sounds synthesised with Web Audio, with an on/off switch.
- Download as PNG or JPG, or share.

## Tech stack

React 18 + Vite. No backend. PNG/JPG export uses [html-to-image](https://github.com/bubkoo/html-to-image) (MIT), loaded from `public/assets/lib`.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` creates a static build in `dist/`.

## Project layout

```
index.html
public/assets/     stickers, letters, fonts, html-to-image
src/
  App.jsx, App.css, main.jsx
  components/      Header, ObjectList, Stage, Sticker, StickerSheet, EnvelopeGrid,
                   EditBar, ExportBar, Objects (the object shapes)
  hooks/           useHistory, usePeel, useAsmr, useExport
  data/            packs.js, objects.js
```

Fonts (Homemade Apple, Instrument Serif, DM Mono, Fredoka) are open-licence; licences are in `public/assets/fonts`.
