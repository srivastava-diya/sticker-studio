// Object definitions, starting stickers and decorations, copied verbatim from design/Main.dc.html.

const paperEdge = 'polygon(0% 2%, 6% 0%, 14% 1.5%, 22% 0%, 31% 1%, 40% 0%, 52% 1.8%, 61% 0.4%, 72% 1.6%, 83% 0%, 92% 1.2%, 100% 0%, 99% 9%, 100% 20%, 98.5% 32%, 100% 45%, 99% 58%, 100% 70%, 98.6% 82%, 100% 93%, 99% 100%, 88% 98.6%, 77% 100%, 66% 98.8%, 55% 100%, 43% 98.5%, 32% 100%, 21% 98.8%, 10% 100%, 0% 98.5%, 1% 87%, 0% 74%, 1.4% 62%, 0% 50%, 1% 37%, 0% 24%, 1.2% 12%)';
export const OBJECTS = [
  { id: 'journal', name: 'Journal page', w: 370, h: 480, r: '3px 10px 22px 3px', bg: 'repeating-linear-gradient(180deg, transparent 0 33px, #cfdcea 33px 34px) 0 0 / 100% 34px, #fdfaf2', swatch: '#f4a7b9',
    shade: 'linear-gradient(90deg, rgba(0,0,0,.12), rgba(0,0,0,0) 7%), linear-gradient(315deg, rgba(0,0,0,.12) 0, rgba(0,0,0,0) 14%), linear-gradient(135deg, rgba(255,255,255,.3), rgba(255,255,255,0) 40%)',
    edge: 'inset 0 0 0 1px rgba(0,0,0,.08)',
    ink: { top: 68, left: 70, w: 274, h: 394, color: '#2f3b66', label: 'Write in your journal', placeholder: 'dear diary...' } },
  { id: 'parchment', name: 'Parchment', w: 400, h: 470, r: '0', swatch: '#e0b872',
    bg: 'radial-gradient(circle, rgba(120,80,30,.18) 1px, transparent 1.6px) 0 0 / 17px 19px, radial-gradient(circle, rgba(120,80,30,.12) 1.2px, transparent 2px) 7px 9px / 23px 29px, radial-gradient(ellipse at 50% 45%, #f6e7c4 0%, #ecd6a6 55%, #d6b37a 100%)',
    clip: paperEdge,
    shade: 'radial-gradient(ellipse 30% 20% at 78% 28%, rgba(150,100,40,.16), rgba(0,0,0,0)), radial-gradient(ellipse 26% 18% at 22% 80%, rgba(150,100,40,.14), rgba(0,0,0,0))',
    edge: 'inset 0 0 46px rgba(110,66,18,.5), inset 0 0 10px rgba(90,50,10,.45)',
    ink: { top: 64, left: 46, w: 308, h: 370, color: '#4a3220', label: 'Write on the parchment', placeholder: 'once upon a time...' } },
  { id: 'postcard', name: 'Postcard', w: 540, h: 340, r: '6px', swatch: '#6f9a8b',
    bg: 'radial-gradient(circle, rgba(140,100,40,.1) 1px, transparent 1.6px) 0 0 / 15px 17px, linear-gradient(160deg, #f4ead3, #e9dab8)',
    shade: 'radial-gradient(ellipse 22% 26% at 12% 86%, rgba(150,105,40,.18), rgba(0,0,0,0)), radial-gradient(ellipse 18% 14% at 88% 12%, rgba(150,105,40,.12), rgba(0,0,0,0))',
    edge: 'inset 0 0 30px rgba(140,100,40,.35), inset 0 0 0 1px rgba(110,80,40,.2)',
    ink: { top: 66, left: 26, w: 232, h: 252, color: '#3b3a5a', label: 'Write on the postcard', placeholder: 'wish you were here...' } },
  { id: 'album', name: 'Photo album', w: 440, h: 420, r: '4px 12px 12px 4px', swatch: '#5a4636',
    bg: 'radial-gradient(circle, rgba(255,240,220,.05) 1px, transparent 1.6px) 0 0 / 13px 15px, linear-gradient(160deg, #2f2925, #231e1b)',
    shade: 'linear-gradient(90deg, rgba(0,0,0,.4), rgba(0,0,0,0) 8%), radial-gradient(ellipse at 50% 40%, rgba(255,240,220,.06), rgba(0,0,0,0) 60%)',
    edge: 'inset 0 0 30px rgba(0,0,0,.5), inset 0 0 0 1px rgba(255,240,220,.08)' },
  { id: 'notebook', name: 'Notebook', w: 340, h: 440, r: '6px 16px 16px 6px', swatch: '#7f9a7a',
    bg: 'repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 1px, rgba(0,0,0,0) 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 1px, rgba(0,0,0,0) 1px 3px), linear-gradient(160deg, #9cb196, #84a07f)',
    shade: 'linear-gradient(90deg, rgba(0,0,0,.22), rgba(0,0,0,0) 10%), linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,0) 50%), linear-gradient(180deg, rgba(0,0,0,0) 75%, rgba(0,0,0,.08))',
    edge: 'inset 0 0 0 1px rgba(0,0,0,.12), inset -3px -3px 0 rgba(0,0,0,.08)' },
  { id: 'laptop', name: 'MacBook', w: 520, h: 340, r: '20px 20px 4px 4px', bg: 'linear-gradient(170deg, #f1f2f4 0%, #dfe1e5 55%, #cbced4 100%)', swatch: '#aab2bd',
    shade: 'linear-gradient(118deg, rgba(255,255,255,.5) 0 24%, rgba(255,255,255,0) 24.3%), linear-gradient(180deg, rgba(255,255,255,0) 70%, rgba(0,0,0,.05))',
    edge: 'inset 0 0 0 1.5px rgba(255,255,255,.85), inset 0 0 0 3px rgba(0,0,0,.05)' },
  { id: 'tablet', name: 'iPad', w: 300, h: 420, r: '30px', bg: 'linear-gradient(160deg, #6f747c, #50545b)', swatch: '#4b5563',
    shade: 'linear-gradient(125deg, rgba(255,255,255,.16) 0 30%, rgba(255,255,255,0) 30.3%), linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,.14))',
    edge: 'inset 0 0 0 2px rgba(255,255,255,.14), inset 0 0 14px rgba(0,0,0,.28)' },
  { id: 'phone', name: 'iPhone', w: 220, h: 440, r: '40px', bg: 'linear-gradient(165deg, #dccff8, #c3b2ee 60%, #b6a4e6)', swatch: '#a78bfa',
    shade: 'linear-gradient(120deg, rgba(255,255,255,.38) 0 22%, rgba(255,255,255,0) 22.3% 64%, rgba(80,60,140,.1))',
    edge: 'inset 0 0 0 4px #a895dc, inset 0 0 0 5.5px rgba(255,255,255,.55), inset 0 0 18px rgba(80,60,140,.18)' },
  { id: 'suitcase', name: 'Suitcase', w: 330, h: 430, r: '26px', bg: 'repeating-linear-gradient(90deg, #f2c9c0 0 34px, #e8b7ad 34px 38px)', swatch: '#ee9c8c',
    shade: 'linear-gradient(90deg, rgba(0,0,0,.18), rgba(0,0,0,0) 16%, rgba(255,255,255,.2) 30%, rgba(255,255,255,0) 44%, rgba(0,0,0,0) 84%, rgba(0,0,0,.2))',
    edge: 'inset 0 0 0 2px rgba(0,0,0,.06), inset 0 4px 6px rgba(255,255,255,.4)' },
  { id: 'pouch', name: 'Pencil case', w: 520, h: 270, r: '44px', swatch: '#f1b7c6', mini: '8px',
    bg: 'repeating-linear-gradient(0deg, rgba(255,255,255,.08) 0 1px, rgba(0,0,0,0) 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 1px, rgba(0,0,0,0) 1px 3px), linear-gradient(170deg, #f7ccd7, #eeb0c1)',
    shade: 'linear-gradient(180deg, rgba(255,255,255,.28), rgba(255,255,255,0) 32%, rgba(0,0,0,0) 68%, rgba(120,40,70,.16))',
    edge: 'inset 0 -6px 14px rgba(120,40,70,.18), inset 0 3px 6px rgba(255,255,255,.4)' },
  { id: 'mirror', name: 'Vanity mirror', w: 430, h: 430, r: '50%', swatch: '#2b3463', mini: '50%', fh: 506,
    bg: 'radial-gradient(circle, rgba(255,255,255,.95) 0 .8px, rgba(0,0,0,0) 1.4px) 0 0 / 23px 19px, radial-gradient(circle, #e8f0f8 0 74%, #c3d0e0 75.5%, #283062 76.5% 100%)',
    shade: 'linear-gradient(128deg, rgba(255,255,255,0) 28%, rgba(255,255,255,.42) 36%, rgba(255,255,255,0) 44%), radial-gradient(circle at 36% 30%, rgba(255,255,255,.35), rgba(255,255,255,0) 30%)',
    edge: 'inset 0 0 0 1px rgba(0,0,0,.2)' },
  { id: 'cork', name: 'Corkboard', w: 560, h: 400, r: '10px', swatch: '#c99a68', mini: '3px',
    bg: 'radial-gradient(circle, rgba(90,55,25,.35) 1px, rgba(0,0,0,0) 1.6px) 0 0 / 7px 9px, radial-gradient(circle, rgba(255,230,190,.35) 1px, rgba(0,0,0,0) 1.6px) 3px 4px / 11px 7px, #c99a68',
    shade: 'radial-gradient(ellipse at 40% 30%, rgba(255,240,210,.18), rgba(0,0,0,0) 60%)',
    edge: 'inset 0 0 0 14px #8b5a35, inset 0 0 0 16px #6f4426, inset 0 6px 12px rgba(0,0,0,.3)' },
  { id: 'trunk', name: 'Steel trunk', w: 560, h: 360, r: '10px', swatch: '#2f8a86', mini: '3px', fh: 384,
    bg: 'linear-gradient(180deg, #34928e, #256f6c)',
    shade: 'linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,0) 35%, rgba(0,0,0,0) 70%, rgba(0,0,0,.18))',
    edge: 'inset 0 0 0 4px #9fa4ab, inset 0 0 0 6px #6d7279' },
  { id: 'passport', name: 'Passport cover', w: 300, h: 420, r: '10px 18px 18px 10px', swatch: '#7a2f3e', mini: '3px',
    bg: 'radial-gradient(circle, rgba(0,0,0,.09) 1px, rgba(0,0,0,0) 1.5px) 0 0 / 5px 5px, linear-gradient(160deg, #823446, #5c2230)',
    shade: 'linear-gradient(125deg, rgba(255,255,255,.12) 0 26%, rgba(255,255,255,0) 26.3%), linear-gradient(90deg, rgba(0,0,0,.25), rgba(0,0,0,0) 8%)',
    edge: 'inset 0 0 0 1px rgba(0,0,0,.35), inset 0 0 18px rgba(0,0,0,.25)' },
  { id: 'tote', name: 'Beach tote', w: 440, h: 380, r: '4px 4px 14px 14px', swatch: '#7fb3c9', mini: '2px 2px 6px 6px', fh: 464,
    clip: 'polygon(0 0, 100% 0, 92% 100%, 8% 100%)',
    bg: 'repeating-linear-gradient(0deg, rgba(0,0,0,.035) 0 1px, rgba(0,0,0,0) 1px 3px), repeating-linear-gradient(90deg, #f6efe0 0 34px, #7fb3c9 34px 58px)',
    shade: 'linear-gradient(90deg, rgba(0,0,0,.16), rgba(0,0,0,0) 18%, rgba(255,255,255,.14) 45%, rgba(0,0,0,0) 70%, rgba(0,0,0,.18)), linear-gradient(180deg, rgba(0,0,0,0) 75%, rgba(0,0,0,.1))',
    edge: 'none' },
  { id: 'jar', name: 'Mason jar', w: 300, h: 400, r: '46px 46px 60px 60px', swatch: '#cfe8e1', mini: '9px', fh: 446,
    bg: 'radial-gradient(ellipse at 50% 85%, rgba(246,200,120,.55), rgba(0,0,0,0) 55%), linear-gradient(90deg, rgba(190,222,214,.95), rgba(238,249,245,.97) 30%, rgba(216,237,231,.95) 70%, rgba(184,216,208,.97))',
    shade: 'linear-gradient(90deg, rgba(0,0,0,.08), rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,.1))',
    edge: 'inset 0 0 0 2px rgba(255,255,255,.6), inset 0 0 0 3px rgba(120,160,150,.35)' }
];
const foot = { laptop: [584, 366, '3px'], notebook: [359, 440, '2px 5px 5px 2px'], album: [440, 482, '2px'], suitcase: [330, 474, '6px'], phone: [220, 440, '7px'], tablet: [300, 420, '5px'], journal: [370, 480, '1px'], parchment: [400, 470, '1px'], postcard: [540, 340, '2px'] };
OBJECTS.forEach((o) => {
  if (!o.clip) { o.clip = 'none'; }
  const f = foot[o.id];
  if (f) { o.fw = o.fw || f[0]; o.fh = o.fh || f[1]; o.mini = o.mini || f[2]; }
});

export const seed = () => ({
  journal: [{ id: 'g1', kind: 'pink02', x: 78, y: 84, rot: 10, z: 1 }],
  album: [{ id: 'm1', kind: 'kawaii06', x: 84, y: 12, rot: 12, z: 1 }],
  notebook: [{ id: 'c1', kind: 'pink15', x: 66, y: 66, rot: 9, z: 1 }],
  parchment: [{ id: 'h1', kind: 'vintage02', x: 82, y: 14, rot: -8, z: 1 }],
  postcard: [{ id: 'k1', kind: 'vintage06', x: 40, y: 88, rot: -10, z: 1 }],
  laptop: [
    { id: 'a1', kind: 'kawaii01', x: 22, y: 30, rot: -10, z: 1 },
    { id: 'a2', kind: 'cats05', x: 72, y: 26, rot: 8, z: 2 },
    { id: 'a3', kind: 'pink13', x: 58, y: 68, rot: -6, z: 3 },
    { id: 'a4', kind: 'kawaii06', x: 30, y: 74, rot: 12, z: 4 },
    { id: 'a5', kind: 'kawaii07', x: 92, y: 88, rot: 4, z: 5 }
  ],
  tablet: [],
  phone: [{ id: 'b1', kind: 'pink11', x: 58, y: 48, rot: -8, z: 1 }],
  suitcase: []
});

export const MIRROR_STARS = [];
for (let i = 0; i < 14; i++) {
  const a = (i / 14) * Math.PI * 2 + 0.2;
  const sz = i % 3 === 0 ? 14 : 9;
  MIRROR_STARS.push({ x: Math.round(215 + Math.cos(a) * 190), y: Math.round(215 + Math.sin(a) * 190), s: sz, h: sz / 2 });
}

export const MARIGOLDS = [{ x: 46, y: 46 }, { x: 514, y: 46 }, { x: 46, y: 314 }, { x: 514, y: 314 }, { x: 180, y: 314 }, { x: 380, y: 314 }];

export const RINGS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export const emptyTexts = () => ({ journal: '', parchment: '', postcard: '' });

// "MacBook", "iPad", "iPhone" keep their capitals; everything else is lower-cased.
export const lowerName = (name) => (/^(i|Mac)/.test(name) ? name : name.toLowerCase());
