export interface SnackPlacement {
  /** Which cell (0..8) in the 3x3 generated sheet to use */
  cell: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  /** Optional depth override for parallax */
  depth?: number;
}

export interface BalajiFlavour {
  id: 'crunchex' | 'crunchem' | 'wheelos' | 'murmura' | 'gathiya';
  name: string;
  shortName: string;
  indexLabel: string;
  lines: [string, string];
  c1: string;
  c2: string;
  ink: string;
  headlineColor: string;
  headlineShadow: string;
  burstColor: string;
  burstAccent: string;
  stickerBg: string;
  sticker: [string, string];
  description: string;
  packetUrl: string;
  elementsUrl: string;
  /** Cell indices (0..8) whose interior white holes should be punched transparent */
  holeCells: number[];
  /** Jagged tear line polygon Y-coords (%) across the packet image */
  tearY: number[];
  /** Top strip polygon for exact clip-path */
  tearTopClip: string;
  /** Lower body polygon for exact clip-path */
  tearBodyClip: string;
  /** Vertical % where the inner foil/shadow lip renders */
  lipTopPct: number;
  lipLeftPct: number;
  lipWidthPct: number;
  /** Packet mouth coordinate in art space (1344 x 752) where chips burst from */
  mouth: { x: number; y: number };
  /** 9 snack pieces bursting from the torn packet */
  pieces: SnackPlacement[];
  /** Floating hero ingredient box above the packet */
  heroPiece: { cell: number; x: number; y: number; w: number; h: number; rot: number };
  /** Pack weight & price */
  weight: string;
  price: number;
  ingredients: string;
  nutrition: {
    energy: string;
    protein: string;
    carbs: string;
    fat: string;
    sodium: string;
  };
  /** Small selector thumbnail crop / tilt */
  accentDot: string;
}

export const UNIT_PRICE = 20;

export const PACKET_BOX = { x: 805, y: 205, w: 465, h: 465 };

/** Horizontal stops for the 13-point jagged foil tear line */
const TEAR_X = [0, 8, 16, 25, 34, 42, 50, 59, 68, 76, 84, 92, 100];

function makeTearClips(ys: number[]): { top: string; body: string } {
  const edgePts = TEAR_X.map((x, i) => `${x}% ${ys[i]}%`);
  const top = `polygon(0% 0%, 100% 0%, ${[...edgePts].reverse().join(', ')})`;
  const body = `polygon(${edgePts.join(', ')}, 100% 100%, 0% 100%)`;
  return { top, body };
}

const STANDARD_TEAR_Y = [21.5, 19.2, 22.8, 18.6, 21.8, 19.0, 22.5, 18.8, 21.6, 19.1, 22.2, 18.9, 21.4];
const WHEELOS_TEAR_Y = [16.8, 14.8, 17.6, 14.5, 17.0, 14.9, 17.4, 14.6, 16.9, 15.0, 17.5, 14.8, 16.6];

const STD_CLIPS = makeTearClips(STANDARD_TEAR_Y);
const WHL_CLIPS = makeTearClips(WHEELOS_TEAR_Y);

export const FLY_PIECE_INDICES = [0, 2, 4, 1, 3];

export const BALAJI_FLAVOURS: BalajiFlavour[] = [
  {
    id: 'crunchex',
    name: 'Crunchex Chilli Tadka',
    shortName: 'Chilli Tadka',
    indexLabel: '01 / 05',
    lines: ['CHILLI', 'TADKA'],
    c1: '#68dcff',
    c2: '#008fd4',
    ink: '#0d1d2e',
    headlineColor: '#fff8ec',
    headlineShadow: '0 10px 28px rgba(0, 62, 110, 0.28)',
    burstColor: '#ffe066',
    burstAccent: '#e52329',
    stickerBg: '#d71920',
    sticker: ['SPICY', 'TADKA'],
    description:
      'Crispy golden wavy potato wafers tossed in fiery chilli tadka masala. Torn fresh, crunch loud.',
    packetUrl:
      '/assets/aistudio/Crunchex_Chilli_Tadka_Wafers_Default_76e7f7b0-9629-4f93-b320-b5793e035ce8_3330c73b.png',
    elementsUrl: '/src/assets/images/balaji_crunchex_elements_1798300522301.jpg',
    holeCells: [6, 7, 8],
    tearY: STANDARD_TEAR_Y,
    tearTopClip: STD_CLIPS.top,
    tearBodyClip: STD_CLIPS.body,
    lipTopPct: 18.6,
    lipLeftPct: 22.5,
    lipWidthPct: 55,
    mouth: { x: 1012, y: 295 },
    heroPiece: { cell: 5, x: 755, y: 82, w: 185, h: 145, rot: -14 },
    pieces: [
      { cell: 0, x: 805, y: 182, w: 148, h: 132, rot: -18 },
      { cell: 1, x: 642, y: 170, w: 142, h: 132, rot: 22 },
      { cell: 2, x: 618, y: 312, w: 158, h: 132, rot: -12 },
      { cell: 3, x: 472, y: 245, w: 146, h: 118, rot: 16 },
      { cell: 4, x: 468, y: 392, w: 142, h: 135, rot: -26 },
      { cell: 0, x: 300, y: 356, w: 142, h: 126, rot: 28 },
      { cell: 6, x: 716, y: 462, w: 94, h: 94, rot: -20 },
      { cell: 7, x: 395, y: 196, w: 90, h: 90, rot: 35 },
      { cell: 8, x: 562, y: 492, w: 92, h: 92, rot: -15 },
    ],
    weight: '35 g',
    price: 20,
    ingredients:
      'Potatoes (89%), Edible Vegetable Oil (Palmolein), Chilli Tadka Seasoning (Red Chilli Powder, Iodised Salt, Garlic Powder, Onion Powder, Black Pepper, Spices & Condiments).',
    nutrition: {
      energy: '542 kcal',
      protein: '6.8 g',
      carbs: '53.2 g',
      fat: '33.6 g',
      sodium: '780 mg',
    },
    accentDot: '#e52329',
  },
  {
    id: 'crunchem',
    name: 'Crunchem Simply Salted',
    shortName: 'Simply Salted',
    indexLabel: '02 / 05',
    lines: ['SIMPLY', 'SALTED'],
    c1: '#ffd06b',
    c2: '#f26a00',
    ink: '#2d1200',
    headlineColor: '#fff9ec',
    headlineShadow: '0 10px 28px rgba(130, 48, 0, 0.25)',
    burstColor: '#fff3c4',
    burstAccent: '#ffe066',
    stickerBg: '#21156e',
    sticker: ['EXTRA', 'CRUNCH'],
    description:
      'Classic thick crinkle-cut golden potato wafers dusted with pure sea salt. Crisp, light, timeless.',
    packetUrl:
      '/assets/aistudio/Crunchem_Simply_Salted_Wafers_Default_c9f74b4c-8601-456e-9cf2-6de0fd609c70_2d338bc5.png',
    elementsUrl: '/src/assets/images/balaji_crunchem_elements_1798300521765.jpg',
    holeCells: [],
    tearY: STANDARD_TEAR_Y,
    tearTopClip: STD_CLIPS.top,
    tearBodyClip: STD_CLIPS.body,
    lipTopPct: 18.6,
    lipLeftPct: 22.8,
    lipWidthPct: 54.4,
    mouth: { x: 1012, y: 295 },
    heroPiece: { cell: 6, x: 760, y: 78, w: 162, h: 162, rot: -10 },
    pieces: [
      { cell: 0, x: 800, y: 186, w: 150, h: 138, rot: -16 },
      { cell: 1, x: 636, y: 176, w: 146, h: 140, rot: 18 },
      { cell: 2, x: 610, y: 320, w: 158, h: 132, rot: -14 },
      { cell: 3, x: 460, y: 256, w: 150, h: 132, rot: 12 },
      { cell: 4, x: 464, y: 404, w: 148, h: 132, rot: -22 },
      { cell: 5, x: 312, y: 344, w: 130, h: 130, rot: 16 },
      { cell: 7, x: 702, y: 458, w: 112, h: 112, rot: -15 },
      { cell: 8, x: 368, y: 188, w: 128, h: 122, rot: 22 },
      { cell: 0, x: 562, y: 486, w: 124, h: 112, rot: 34 },
    ],
    weight: '35 g',
    price: 20,
    ingredients:
      'Potatoes (91%), Edible Vegetable Oil (Palmolein), Iodised Sea Salt (1.4%). No artificial colours or flavours.',
    nutrition: {
      energy: '548 kcal',
      protein: '6.6 g',
      carbs: '52.4 g',
      fat: '34.5 g',
      sodium: '620 mg',
    },
    accentDot: '#f26a00',
  },
  {
    id: 'wheelos',
    name: 'Wheelos Masala',
    shortName: 'Wheelos',
    indexLabel: '03 / 05',
    lines: ['WHEELOS', 'MASALA'],
    c1: '#c5f75c',
    c2: '#2d9e10',
    ink: '#0d2606',
    headlineColor: '#fffde8',
    headlineShadow: '0 10px 28px rgba(15, 70, 5, 0.28)',
    burstColor: '#fff59d',
    burstAccent: '#ff9800',
    stickerBg: '#163d08',
    sticker: ['FUN', 'WHEELS'],
    description:
      'Crunchy golden spoked wheel snacks coated in tangy chatpata masala. Big crunch in every spin.',
    packetUrl:
      '/assets/aistudio/Wheelos_Masala_Default_Image_6781af0e-7d9b-4926-91bb-490bf570b06c_987c109f.png',
    elementsUrl: '/src/assets/images/balaji_wheelos_elements_1798300522572.jpg',
    holeCells: [0, 2, 3, 5, 7, 8],
    tearY: WHEELOS_TEAR_Y,
    tearTopClip: WHL_CLIPS.top,
    tearBodyClip: WHL_CLIPS.body,
    lipTopPct: 14.5,
    lipLeftPct: 23.2,
    lipWidthPct: 53.6,
    mouth: { x: 1012, y: 274 },
    heroPiece: { cell: 1, x: 742, y: 66, w: 176, h: 176, rot: -18 },
    pieces: [
      { cell: 0, x: 788, y: 172, w: 142, h: 142, rot: 14 },
      { cell: 2, x: 626, y: 168, w: 144, h: 144, rot: -20 },
      { cell: 3, x: 604, y: 318, w: 144, h: 144, rot: 22 },
      { cell: 4, x: 454, y: 296, w: 156, h: 98, rot: -12 },
      { cell: 5, x: 468, y: 406, w: 138, h: 138, rot: 26 },
      { cell: 7, x: 300, y: 356, w: 142, h: 142, rot: -16 },
      { cell: 8, x: 708, y: 454, w: 126, h: 126, rot: 18 },
      { cell: 6, x: 360, y: 176, w: 140, h: 140, rot: -32 },
      { cell: 0, x: 562, y: 492, w: 112, h: 112, rot: 40 },
    ],
    weight: '40 g',
    price: 20,
    ingredients:
      'Refined Wheat Flour (Maida), Edible Vegetable Oil (Palmolein), Tapioca Starch, Masala Seasoning (Dry Mango, Cumin, Coriander, Red Chilli, Black Salt, Garlic, Onion).',
    nutrition: {
      energy: '518 kcal',
      protein: '7.1 g',
      carbs: '60.8 g',
      fat: '27.4 g',
      sodium: '840 mg',
    },
    accentDot: '#2d9e10',
  },
  {
    id: 'murmura',
    name: 'Masala Sev Murmura',
    shortName: 'Sev Murmura',
    indexLabel: '04 / 05',
    lines: ['SEV', 'MURMURA'],
    c1: '#ffec70',
    c2: '#f09400',
    ink: '#2d113d',
    headlineColor: '#fffdf2',
    headlineShadow: '0 10px 28px rgba(90, 24, 120, 0.28)',
    burstColor: '#fff9c4',
    burstAccent: '#7b1fa2',
    stickerBg: '#5c1882',
    sticker: ['FULL', 'MASALA'],
    description:
      'Spiced puffed rice, crispy golden besan sev and crunchy roasted peanuts packed with street-style masala.',
    packetUrl:
      '/assets/aistudio/Masala_Sev_Murmura_Default_Image_37383989-933b-4b04-8869-3c106db747ff_b78112b3.png',
    elementsUrl: '/src/assets/images/balaji_murmura_elements_1798300522481.jpg',
    holeCells: [],
    tearY: STANDARD_TEAR_Y,
    tearTopClip: STD_CLIPS.top,
    tearBodyClip: STD_CLIPS.body,
    lipTopPct: 18.6,
    lipLeftPct: 26.2,
    lipWidthPct: 47.6,
    mouth: { x: 1012, y: 295 },
    heroPiece: { cell: 0, x: 752, y: 80, w: 168, h: 168, rot: -12 },
    pieces: [
      { cell: 3, x: 786, y: 180, w: 146, h: 146, rot: 14 },
      { cell: 4, x: 632, y: 178, w: 140, h: 140, rot: -18 },
      { cell: 6, x: 604, y: 318, w: 152, h: 152, rot: 22 },
      { cell: 2, x: 454, y: 256, w: 144, h: 144, rot: -14 },
      { cell: 7, x: 462, y: 404, w: 144, h: 144, rot: 20 },
      { cell: 1, x: 310, y: 356, w: 112, h: 112, rot: -26 },
      { cell: 5, x: 704, y: 462, w: 106, h: 106, rot: 18 },
      { cell: 8, x: 378, y: 192, w: 98, h: 98, rot: -20 },
      { cell: 3, x: 562, y: 486, w: 120, h: 120, rot: 35 },
    ],
    weight: '45 g',
    price: 20,
    ingredients:
      'Puffed Rice (Murmura 42%), Chickpea Flour Sev (34%), Roasted Peanuts (12%), Edible Vegetable Oil, Turmeric, Red Chilli Powder, Black Salt, Cumin & Hing.',
    nutrition: {
      energy: '496 kcal',
      protein: '11.4 g',
      carbs: '56.2 g',
      fat: '25.1 g',
      sodium: '710 mg',
    },
    accentDot: '#6a1b9a',
  },
  {
    id: 'gathiya',
    name: 'Papdi Gathiya',
    shortName: 'Papdi Gathiya',
    indexLabel: '05 / 05',
    lines: ['PAPDI', 'GATHIYA'],
    c1: '#d8ecff',
    c2: '#5596d6',
    ink: '#102133',
    headlineColor: '#fffdf8',
    headlineShadow: '0 10px 28px rgba(16, 48, 86, 0.25)',
    burstColor: '#fff4c2',
    burstAccent: '#388e3c',
    stickerBg: '#1b2430',
    sticker: ['FLAKY', 'CLASSIC'],
    description:
      'Authentic Gujarati gram-flour papdi gathiya ribbons flecked with ajwain and crushed black pepper.',
    packetUrl:
      '/assets/aistudio/Papdi_Gathiya_Default_Image_58f0ed6f-f52d-4571-8a9e-a0474b336e3d_5483ad19.png',
    elementsUrl: '/src/assets/images/balaji_gathiya_elements_1798300524730.jpg',
    holeCells: [],
    tearY: STANDARD_TEAR_Y,
    tearTopClip: STD_CLIPS.top,
    tearBodyClip: STD_CLIPS.body,
    lipTopPct: 18.6,
    lipLeftPct: 26.2,
    lipWidthPct: 47.6,
    mouth: { x: 1012, y: 295 },
    heroPiece: { cell: 6, x: 750, y: 74, w: 168, h: 168, rot: -16 },
    pieces: [
      { cell: 0, x: 786, y: 184, w: 166, h: 100, rot: -14 },
      { cell: 1, x: 630, y: 170, w: 146, h: 142, rot: 16 },
      { cell: 4, x: 586, y: 318, w: 178, h: 132, rot: -12 },
      { cell: 2, x: 444, y: 260, w: 162, h: 104, rot: 18 },
      { cell: 5, x: 446, y: 396, w: 144, h: 144, rot: -20 },
      { cell: 3, x: 314, y: 356, w: 122, h: 122, rot: 26 },
      { cell: 7, x: 700, y: 454, w: 128, h: 128, rot: 24 },
      { cell: 8, x: 368, y: 182, w: 120, h: 120, rot: -28 },
      { cell: 0, x: 552, y: 488, w: 138, h: 90, rot: 16 },
    ],
    weight: '50 g',
    price: 20,
    ingredients:
      'Chickpea Flour (Besan 68%), Edible Vegetable Oil (Palmolein), Iodised Salt, Carom Seeds (Ajwain), Black Pepper, Asafoetida (Hing), Raising Agent (INS 500ii).',
    nutrition: {
      energy: '535 kcal',
      protein: '14.2 g',
      carbs: '46.5 g',
      fat: '32.6 g',
      sodium: '760 mg',
    },
    accentDot: '#2f6ea8',
  },
];

export function bgGradient(flavour: BalajiFlavour): string {
  return `radial-gradient(120% 120% at 8% 0%, ${flavour.c1} 0%, ${flavour.c2} 78%)`;
}

export function buildStarburstPoints(points = 32, outerR = 51, innerR = 43): string {
  const coords: string[] = [];
  for (let i = 0; i < points; i++) {
    const angle = (Math.PI * 2 * i) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    coords.push(`${(Math.cos(angle) * r).toFixed(2)},${(Math.sin(angle) * r).toFixed(2)}`);
  }
  return coords.join(' ');
}
