import { BALAJI_FLAVOURS, BalajiFlavour } from './balajiData';

export interface PreparedBalajiFlavour {
  packetTop: HTMLImageElement;
  packetBody: HTMLImageElement;
  selectorImg: HTMLImageElement;
  /** 9 auto-trimmed transparent snack element canvases (indexed 0..8 matching 3x3 grid) */
  cells: HTMLCanvasElement[];
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve(img), () => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = () => reject(new Error(`Failed to load: ${url}`));
    img.src = url;
  });
}

function makeImgClone(src: string, alt: string): HTMLImageElement {
  const img = new Image();
  img.src = src;
  img.alt = alt;
  img.draggable = false;
  return img;
}

/**
 * Flood-fills the white studio background (and faint neutral shadows) from cell borders,
 * optionally punches enclosed white holes (for Wheelos spokes & red chilli rings),
 * applies gentle 1px edge feathering, and trims to the tight alpha bounding box.
 */
function extractTransparentCell(
  sheet: HTMLImageElement,
  cellIndex: number,
  punchHoles: boolean,
): HTMLCanvasElement {
  const col = cellIndex % 3;
  const row = Math.floor(cellIndex / 3);
  const cellW = Math.floor(sheet.naturalWidth / 3);
  const cellH = Math.floor(sheet.naturalHeight / 3);

  const rawCanvas = document.createElement('canvas');
  rawCanvas.width = cellW;
  rawCanvas.height = cellH;
  const rawCtx = rawCanvas.getContext('2d', { willReadFrequently: true });
  if (!rawCtx) return rawCanvas;

  rawCtx.drawImage(sheet, col * cellW, row * cellH, cellW, cellH, 0, 0, cellW, cellH);

  const imageData = rawCtx.getImageData(0, 0, cellW, cellH);
  const data = imageData.data;
  const total = cellW * cellH;
  const visited = new Uint8Array(total);
  const isBgMask = new Uint8Array(total);

  const isBgPixel = (idx: number, strict = false): boolean => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const sat = maxC - minC;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    if (strict) {
      return (minC >= 218 && sat <= 28) || (luma >= 198 && sat <= 16);
    }
    // Pure white studio backdrop, neutral/cool shadows, and soft warm beige cast shadows
    if (minC >= 224 && sat <= 30) return true;
    if (luma >= 186 && sat <= 20) return true;
    if (luma >= 202 && b >= 178 && r >= g && g >= b && sat <= 38) return true;
    return false;
  };

  // BFS flood-fill from all 4 outer edges of the cell
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueue = (idx: number) => {
    if (idx < 0 || idx >= total || visited[idx]) return;
    if (isBgPixel(idx, false)) {
      visited[idx] = 1;
      isBgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < cellW; x++) {
    enqueue(x);
    enqueue((cellH - 1) * cellW + x);
  }
  for (let y = 1; y < cellH - 1; y++) {
    enqueue(y * cellW);
    enqueue(y * cellW + (cellW - 1));
  }

  while (head < tail) {
    const curr = queue[head++];
    const x = curr % cellW;
    const y = (curr - x) / cellW;
    if (x > 0) enqueue(curr - 1);
    if (x < cellW - 1) enqueue(curr + 1);
    if (y > 0) enqueue(curr - cellW);
    if (y < cellH - 1) enqueue(curr + cellW);
  }

  // Optionally punch enclosed pure white/shadow holes (Wheelos spokes & chilli rings)
  if (punchHoles) {
    for (let i = 0; i < total; i++) {
      if (!isBgMask[i] && isBgPixel(i, true)) {
        isBgMask[i] = 1;
      }
    }
  }

  // Strip a 1px ring of pale neutral/beige anti-aliased fringe pixels bordering the background
  const fringeStrip = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    if (isBgMask[i]) continue;
    const x = i % cellW;
    const y = (i - x) / cellW;
    const touchesBg =
      (x > 0 && isBgMask[i - 1]) ||
      (x < cellW - 1 && isBgMask[i + 1]) ||
      (y > 0 && isBgMask[i - cellW]) ||
      (y < cellH - 1 && isBgMask[i + cellW]);
    if (!touchesBg) continue;
    const p = i * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const sat = maxC - minC;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    if (luma >= 198 && sat <= 46) {
      fringeStrip[i] = 1;
    }
  }
  for (let i = 0; i < total; i++) {
    if (fringeStrip[i]) isBgMask[i] = 1;
  }

  // Zero out background pixels, softly un-matte white halos on border pixels, and find tight bounding box
  let minX = cellW;
  let minY = cellH;
  let maxX = 0;
  let maxY = 0;

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    if (isBgMask[i]) {
      data[p + 3] = 0;
    } else {
      const x = i % cellW;
      const y = (i - x) / cellW;
      const touchesBg =
        (x > 0 && isBgMask[i - 1]) ||
        (x < cellW - 1 && isBgMask[i + 1]) ||
        (y > 0 && isBgMask[i - cellW]) ||
        (y < cellH - 1 && isBgMask[i + cellW]);

      if (touchesBg) {
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        const sat = maxC - minC;
        if (minC > 180 && sat < 52) {
          // Softly fade and un-premultiply white-blended border pixels to eliminate halos
          const alpha = 0.35;
          data[p] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - alpha)) / alpha)));
          data[p + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - alpha)) / alpha)));
          data[p + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - alpha)) / alpha)));
          data[p + 3] = 95;
        } else {
          data[p + 3] = 225;
        }
      }

      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  rawCtx.putImageData(imageData, 0, 0);

  if (maxX <= minX || maxY <= minY) {
    return rawCanvas;
  }

  const pad = 4;
  const tx = Math.max(0, minX - pad);
  const ty = Math.max(0, minY - pad);
  const tw = Math.min(cellW - tx, maxX - minX + 1 + pad * 2);
  const th = Math.min(cellH - ty, maxY - minY + 1 + pad * 2);

  const trimmed = document.createElement('canvas');
  trimmed.width = tw;
  trimmed.height = th;
  const tCtx = trimmed.getContext('2d');
  if (tCtx) {
    tCtx.drawImage(rawCanvas, tx, ty, tw, th, 0, 0, tw, th);
  }
  return trimmed;
}

export function cloneCanvas(source: HTMLCanvasElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = source.width;
  canvas.height = source.height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(source, 0, 0);
  }
  return canvas;
}

export async function prepareBalajiFlavour(
  flavour: BalajiFlavour,
): Promise<PreparedBalajiFlavour> {
  const [packetImg, elementsSheet] = await Promise.all([
    loadImage(flavour.packetUrl),
    loadImage(flavour.elementsUrl),
  ]);

  const holeSet = new Set(flavour.holeCells);
  const cells: HTMLCanvasElement[] = [];
  for (let i = 0; i < 9; i++) {
    cells.push(extractTransparentCell(elementsSheet, i, holeSet.has(i)));
  }

  return {
    packetTop: makeImgClone(packetImg.src, `${flavour.name} torn wrapper top`),
    packetBody: makeImgClone(packetImg.src, `${flavour.name} packet`),
    selectorImg: makeImgClone(packetImg.src, flavour.name),
    cells,
  };
}

export async function waitForFonts(): Promise<void> {
  if (!('fonts' in document) || !document.fonts) return;
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('italic 900 100px "Archivo"'),
        document.fonts.load('500 15px "DM Sans"'),
        document.fonts.load('700 15px "DM Sans"'),
        document.fonts.load('800 15px "DM Sans"'),
        document.fonts.ready,
      ]),
      new Promise<void>((resolve) => window.setTimeout(resolve, 4000)),
    ]);
  } catch {
    // Proceed with fallbacks
  }
}

export function loadAllBalajiFlavours(): Promise<PreparedBalajiFlavour>[] {
  return BALAJI_FLAVOURS.map((f) => prepareBalajiFlavour(f));
}
