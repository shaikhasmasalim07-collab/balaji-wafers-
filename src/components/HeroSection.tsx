import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BALAJI_FLAVOURS,
  bgGradient,
  buildStarburstPoints,
  FLY_PIECE_INDICES,
  PACKET_BOX,
  UNIT_PRICE,
} from '../balajiData';
import { cloneCanvas, PreparedBalajiFlavour, waitForFonts } from '../balajiAssets';
import { PageRoute } from '../storeData';

type GsapInstance = {
  timeline: (vars?: Record<string, unknown>) => GsapTimeline;
  to: (target: unknown, vars: Record<string, unknown>) => GsapTween;
  fromTo: (
    target: unknown,
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>,
  ) => GsapTween;
  set: (target: unknown, vars: Record<string, unknown>) => void;
  killTweensOf: (target: unknown) => void;
  delayedCall: (delay: number, callback: () => void) => GsapTween;
};

type GsapTween = { kill: () => void };

type GsapTimeline = {
  fromTo: (
    target: unknown,
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>,
    position?: number | string,
  ) => GsapTimeline;
  to: (
    target: unknown,
    vars: Record<string, unknown>,
    position?: number | string,
  ) => GsapTimeline;
  kill: () => void;
};

declare global {
  interface Window {
    gsap?: GsapInstance;
  }
}

interface LayoutMetrics {
  W: number;
  H: number;
  scale: number;
  stageX: number;
  stageY: number;
  artS: number;
  artX: number;
  artY: number;
  isMobile: boolean;
  Ws: number;
  Hs: number;
  Dw: number;
}

interface HeroSectionProps {
  flavourArts: (PreparedBalajiFlavour | null)[];
  flavourPromises: (Promise<PreparedBalajiFlavour> | null)[];
  totalBagCount: number;
  onAddFlavourToCart: (flavourIndex: number, qty: number) => void;
  onOpenCart: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenIngredients: (flavourIndex: number) => void;
  onActiveFlavourChange?: (flavourIndex: number) => void;
  onScrollExplore?: () => void;
}

function waitForGsap(): Promise<GsapInstance> {
  if (window.gsap) return Promise.resolve(window.gsap);
  return new Promise((resolve, reject) => {
    const start = performance.now();
    const timer = window.setInterval(() => {
      if (window.gsap) {
        window.clearInterval(timer);
        resolve(window.gsap);
      } else if (performance.now() - start > 5000) {
        window.clearInterval(timer);
        reject(new Error('GSAP failed to load'));
      }
    }, 20);
  });
}

function formatInr(value: number): string {
  return `₹${value}`;
}

export function HeroSection({
  flavourArts,
  flavourPromises,
  totalBagCount,
  onAddFlavourToCart,
  onOpenCart,
  onNavigate,
  onOpenIngredients,
  onActiveFlavourChange,
  onScrollExplore,
}: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [qty, setQty] = useState(1);

  const currentIndexRef = useRef(0);
  const qtyRef = useRef(1);
  const isTransitioningRef = useRef(false);
  const assetsReadyRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const flavourArtsRef = useRef(flavourArts);
  const flavourPromisesRef = useRef(flavourPromises);
  flavourArtsRef.current = flavourArts;
  flavourPromisesRef.current = flavourPromises;

  const gsapRef = useRef<GsapInstance | null>(null);
  const activeTimelineRef = useRef<GsapTimeline | null>(null);

  const layoutRef = useRef<LayoutMetrics>({
    W: 1344,
    H: 752,
    scale: 1,
    stageX: 0,
    stageY: 0,
    artS: 1,
    artX: 0,
    artY: 0,
    isMobile: false,
    Ws: 1344,
    Hs: 752,
    Dw: 430,
  });

  // Core DOM refs
  const heroShellRef = useRef<HTMLElement>(null);
  const sbProbeRef = useRef<HTMLDivElement>(null);
  const bgBaseRef = useRef<HTMLDivElement>(null);
  const bgFloodRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const flyLayerRef = useRef<HTMLDivElement>(null);

  // Parallax wrappers
  const heroPiecePxRef = useRef<HTMLDivElement>(null);
  const headlinePxRef = useRef<HTMLDivElement>(null);
  const piecePxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const packetPxRef = useRef<HTMLDivElement>(null);
  const stickerPxRef = useRef<HTMLDivElement>(null);

  // Anim wrappers
  const heroPieceAnimRef = useRef<HTMLDivElement>(null);
  const pieceAnimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const packetTiltRef = useRef<HTMLDivElement>(null);
  const packetBodyRef = useRef<HTMLDivElement>(null);
  const packetFoilLipRef = useRef<HTMLDivElement>(null);
  const packetTopRef = useRef<HTMLDivElement>(null);
  const foilSparkRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stickerAnimRef = useRef<HTMLDivElement>(null);

  // Float wrappers
  const heroPieceFltRef = useRef<HTMLDivElement>(null);
  const pieceFltRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stickerFltRef = useRef<HTMLDivElement>(null);

  // Sprite slots
  const heroPieceSlotRef = useRef<HTMLSpanElement>(null);
  const pieceSlotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const packetBodySlotRef = useRef<HTMLSpanElement>(null);
  const packetTopSlotRef = useRef<HTMLSpanElement>(null);

  // Copy & controls refs
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const stickerSvgPolyRef = useRef<SVGPolygonElement>(null);
  const stickerLine1Ref = useRef<HTMLSpanElement>(null);
  const stickerLine2Ref = useRef<HTMLSpanElement>(null);
  const descTextRef = useRef<HTMLParagraphElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const qtyNumRef = useRef<HTMLSpanElement>(null);
  const addBtnRef = useRef<HTMLButtonElement>(null);

  const starburstPoints = useMemo(() => buildStarburstPoints(32, 51, 43), []);
  const activeFlavour = BALAJI_FLAVOURS[currentIndex];

  useEffect(() => {
    qtyRef.current = qty;
  }, [qty]);

  const updateLayout = useCallback(() => {
    const shell = heroShellRef.current;
    const stage = stageRef.current;
    const art = artRef.current;
    const headlineWrap = headlinePxRef.current;
    const headline = headlineRef.current;
    if (!shell || !stage || !art || !headlineWrap || !headline) return;

    const W = shell.clientWidth || window.innerWidth;
    const H = shell.clientHeight || window.innerHeight;
    const isMobile = W / H < 0.8 || W < 560;

    shell.classList.toggle('m', isMobile);

    let scale = 1;
    let stageX = 0;
    let stageY = 0;
    let Ws = 1344;
    let Hs = 752;
    let Dw = 430;
    let artS = 1;
    let artX = 0;
    let artY = 0;

    if (!isMobile) {
      const Wd = Math.max(900, (752 * W) / H);
      scale = Math.min(H / 752, W / Wd);
      Ws = Math.min(W / scale, 1560);
      Hs = H / scale;
      stageX = (W - Ws * scale) / 2;
      stageY = 0;

      stage.style.width = `${Ws}px`;
      stage.style.height = `${Hs}px`;
      stage.style.transform = `translate(${stageX}px, 0px) scale(${scale})`;
      stage.classList.toggle('compact-nav', Ws < 1130);

      artS = Math.min(1, (Ws - 490) / 700);
      artX = Ws - 78 - 1266 * artS;
      artY = Hs - 752 * artS;

      art.style.transform = `translate(${artX}px, ${artY}px) scale(${artS})`;

      headlineWrap.style.left = `${(56 - artX) / artS}px`;
      headlineWrap.style.top = `${(164 - artY) / artS}px`;
      headline.style.fontSize = `${148 / artS}px`;
    } else {
      Dw = Math.max(430, (760 * W) / H);
      scale = W / Dw;
      Ws = Dw;
      Hs = H / scale;
      stageX = 0;
      stageY = 0;

      stage.style.width = `${Dw}px`;
      stage.style.height = `${Hs}px`;
      stage.style.transform = `scale(${scale})`;
      stage.classList.remove('compact-nav');

      const rawSb = sbProbeRef.current ? sbProbeRef.current.getBoundingClientRect().height : 0;
      const sb = rawSb / scale;
      shell.style.setProperty('--sb', `${sb}px`);

      const bottom = Hs - 216 - sb;
      artS = Math.min(0.62, Math.max(0.42, (bottom - 360) / 480));
      artX = Dw + 16 - 1266 * artS;
      artY = bottom - 730 * artS;

      art.style.transform = `translate(${artX}px, ${artY}px) scale(${artS})`;

      headlineWrap.style.left = `${(26 - artX) / artS}px`;
      headlineWrap.style.top = `${(162 - artY) / artS}px`;

      headline.style.fontSize = '100px';
      const lineEls = headline.querySelectorAll<HTMLElement>('.hl-line');
      let maxLineW = 1;
      lineEls.forEach((line, idx) => {
        const indent = idx === 1 ? 26 : 0;
        const w = line.offsetWidth + indent;
        if (w > maxLineW) maxLineW = w;
      });
      const fitted = Math.min(116, (100 * (Dw - 62)) / maxLineW);
      headline.style.fontSize = `${fitted / artS}px`;
    }

    layoutRef.current = { W, H, scale, stageX, stageY, artS, artX, artY, isMobile, Ws, Hs, Dw };
  }, []);

  const getHeadlineChars = useCallback((): HTMLElement[] => {
    const h = headlineRef.current;
    if (!h) return [];
    return Array.from(h.querySelectorAll<HTMLElement>('.hl-char'));
  }, []);

  const rebuildHeadline = useCallback(
    (flavourIndex: number) => {
      const h = headlineRef.current;
      if (!h) return;
      const flavour = BALAJI_FLAVOURS[flavourIndex];
      h.style.color = flavour.headlineColor;
      h.style.textShadow = flavour.headlineShadow;

      const frag = document.createDocumentFragment();
      flavour.lines.forEach((lineText, lineIdx) => {
        const lineSpan = document.createElement('span');
        lineSpan.className = lineIdx === 1 ? 'hl-line hl-line-2' : 'hl-line';
        for (const ch of lineText) {
          const charSpan = document.createElement('span');
          charSpan.className = 'hl-char';
          charSpan.textContent = ch === ' ' ? '\u00A0' : ch;
          charSpan.addEventListener('pointerenter', () => {
            const gsap = gsapRef.current;
            if (!gsap || isTransitioningRef.current || reducedMotionRef.current) return;
            gsap.killTweensOf(charSpan);
            gsap.fromTo(
              charSpan,
              { scaleY: 0.78, scaleX: 1.12 },
              {
                scaleY: 1,
                scaleX: 1,
                duration: 0.9,
                ease: 'elastic.out(1, 0.35)',
              },
            );
          });
          lineSpan.appendChild(charSpan);
        }
        frag.appendChild(lineSpan);
      });

      h.replaceChildren(frag);
      updateLayout();
    },
    [updateLayout],
  );

  const applyFlavourToDOM = useCallback(
    (flavourIndex: number) => {
      const flavour = BALAJI_FLAVOURS[flavourIndex];
      const art = flavourArtsRef.current[flavourIndex];
      if (!art) return;

      if (heroShellRef.current) {
        heroShellRef.current.style.setProperty('--ink', flavour.ink);
        heroShellRef.current.style.setProperty('--sticker', flavour.stickerBg);
      }

      if (packetBodyRef.current) {
        packetBodyRef.current.style.clipPath = flavour.tearBodyClip;
      }
      if (packetTopRef.current) {
        packetTopRef.current.style.clipPath = flavour.tearTopClip;
      }
      if (packetFoilLipRef.current) {
        packetFoilLipRef.current.style.top = `${flavour.lipTopPct}%`;
        packetFoilLipRef.current.style.left = `${flavour.lipLeftPct}%`;
        packetFoilLipRef.current.style.width = `${flavour.lipWidthPct}%`;
      }

      // Clone img nodes so shared flavourArts stay intact across remounts
      const bodyClone = art.packetBody.cloneNode(true) as HTMLImageElement;
      const topClone = art.packetTop.cloneNode(true) as HTMLImageElement;
      packetBodySlotRef.current?.replaceChildren(bodyClone);
      packetTopSlotRef.current?.replaceChildren(topClone);

      if (heroPiecePxRef.current) {
        heroPiecePxRef.current.style.left = `${flavour.heroPiece.x}px`;
        heroPiecePxRef.current.style.top = `${flavour.heroPiece.y}px`;
        heroPiecePxRef.current.style.width = `${flavour.heroPiece.w}px`;
        heroPiecePxRef.current.style.height = `${flavour.heroPiece.h}px`;
      }
      heroPieceSlotRef.current?.replaceChildren(cloneCanvas(art.cells[flavour.heroPiece.cell]));

      for (let i = 0; i < 9; i++) {
        const p = flavour.pieces[i];
        const pxEl = piecePxRefs.current[i];
        if (pxEl) {
          pxEl.style.left = `${p.x}px`;
          pxEl.style.top = `${p.y}px`;
          pxEl.style.width = `${p.w}px`;
          pxEl.style.height = `${p.h}px`;
        }
        pieceSlotRefs.current[i]?.replaceChildren(cloneCanvas(art.cells[p.cell]));
      }

      if (stickerSvgPolyRef.current) {
        stickerSvgPolyRef.current.setAttribute('fill', flavour.stickerBg);
      }
      if (stickerLine1Ref.current) stickerLine1Ref.current.textContent = flavour.sticker[0];
      if (stickerLine2Ref.current) stickerLine2Ref.current.textContent = flavour.sticker[1];
      if (descTextRef.current) descTextRef.current.textContent = flavour.description;
      if (counterRef.current) counterRef.current.textContent = flavour.indexLabel;

      rebuildHeadline(flavourIndex);
      currentIndexRef.current = flavourIndex;
      setCurrentIndex(flavourIndex);
      onActiveFlavourChange?.(flavourIndex);
    },
    [onActiveFlavourChange, rebuildHeadline],
  );

  const playTearAndBurstIn = useCallback(
    (flavourIndex: number, isFirstLoad: boolean) => {
      const gsap = gsapRef.current;
      if (!gsap) {
        isTransitioningRef.current = false;
        return;
      }

      const flavour = BALAJI_FLAVOURS[flavourIndex];
      const chars = getHeadlineChars();
      const pieceTargets = pieceAnimRefs.current.filter(Boolean) as HTMLDivElement[];
      const sparkTargets = foilSparkRefs.current.filter(Boolean) as HTMLSpanElement[];

      if (reducedMotionRef.current) {
        gsap.set(
          [
            heroPieceAnimRef.current,
            stickerAnimRef.current,
            descTextRef.current,
            counterRef.current,
            packetTiltRef.current,
            ...pieceTargets,
            ...chars,
          ].filter(Boolean),
          { x: 0, y: 0, yPercent: 0, scale: 1, scaleX: 1, scaleY: 1, opacity: 1 },
        );
        flavour.pieces.forEach((p, i) => {
          const el = pieceAnimRefs.current[i];
          if (el) gsap.set(el, { rotation: p.rot });
        });
        if (heroPieceAnimRef.current) {
          gsap.set(heroPieceAnimRef.current, { rotation: flavour.heroPiece.rot });
        }
        if (packetTopRef.current) {
          gsap.set(packetTopRef.current, { x: 86, y: -102, rotation: -32, opacity: 1 });
        }
        if (packetFoilLipRef.current) {
          gsap.set(packetFoilLipRef.current, { opacity: 1, scaleY: 1 });
        }
        gsap.set(sparkTargets, { opacity: 0 });
        isTransitioningRef.current = false;
        return;
      }

      activeTimelineRef.current?.kill();

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          isTransitioningRef.current = false;
        },
      });
      activeTimelineRef.current = tl;

      if (packetTiltRef.current) {
        tl.fromTo(
          packetTiltRef.current,
          {
            scaleX: isFirstLoad ? 0.92 : 1,
            scaleY: isFirstLoad ? 0.92 : 0.95,
            rotation: isFirstLoad ? -12 : -5.5,
          },
          { scaleX: 1.04, scaleY: 0.94, rotation: -7.5, duration: 0.12, ease: 'power2.in' },
          0,
        ).to(
          packetTiltRef.current,
          { scaleX: 1, scaleY: 1, rotation: -5.5, duration: 0.55, ease: 'elastic.out(1.2, 0.45)' },
          0.12,
        );
      }

      if (packetTopRef.current) {
        tl.fromTo(
          packetTopRef.current,
          { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 },
          {
            x: 86,
            y: -102,
            rotation: -32,
            scale: 0.96,
            opacity: 1,
            duration: 0.85,
            ease: 'back.out(1.55)',
          },
          0.1,
        );
      }

      if (packetFoilLipRef.current) {
        tl.fromTo(
          packetFoilLipRef.current,
          { opacity: 0, scaleY: 0.15 },
          { opacity: 1, scaleY: 1, duration: 0.28, ease: 'power2.out' },
          0.12,
        );
      }

      sparkTargets.forEach((sp, i) => {
        const angle = -2.6 + i * 0.42;
        const dist = 68 + (i % 3) * 34;
        tl.fromTo(
          sp,
          { x: 0, y: 0, scale: 0, rotation: 0, opacity: 1 },
          {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist - 18,
            scale: 1,
            rotation: 180 + i * 65,
            opacity: 0,
            duration: 0.62,
            ease: 'power2.out',
          },
          0.11 + i * 0.015,
        );
      });

      for (let i = 0; i < 9; i++) {
        const el = pieceAnimRefs.current[i];
        if (!el) continue;
        const p = flavour.pieces[i];
        const dx = flavour.mouth.x - (p.x + p.w / 2);
        const dy = flavour.mouth.y - (p.y + p.h / 2);
        tl.fromTo(
          el,
          { x: dx, y: dy, scale: 0.18, rotation: p.rot - 190 - i * 26, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: p.rot,
            opacity: 1,
            duration: 0.9 + i * 0.035,
            ease: 'back.out(1.28)',
          },
          0.16 + i * 0.042,
        );
      }

      if (heroPieceAnimRef.current) {
        const h = flavour.heroPiece;
        const dx = flavour.mouth.x - (h.x + h.w / 2);
        const dy = flavour.mouth.y - (h.y + h.h / 2);
        tl.fromTo(
          heroPieceAnimRef.current,
          { x: dx, y: dy, scale: 0, rotation: h.rot - 95, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: h.rot,
            opacity: 1,
            duration: 0.96,
            ease: 'back.out(1.45)',
          },
          0.24,
        );
      }

      if (chars.length > 0) {
        tl.fromTo(
          chars,
          { yPercent: 118, rotation: 9 },
          {
            yPercent: 0,
            rotation: 0,
            duration: 0.78,
            ease: 'power4.out',
            stagger: 0.032,
          },
          0.14,
        );
      }

      if (stickerAnimRef.current) {
        tl.fromTo(
          stickerAnimRef.current,
          { scale: 0, rotation: -190 },
          { scale: 1, rotation: 0, duration: 0.76, ease: 'back.out(2.2)' },
          0.52,
        );
      }

      const textTargets = [descTextRef.current, counterRef.current].filter(Boolean);
      if (textTargets.length > 0) {
        tl.fromTo(
          textTargets,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 },
          0.3,
        );
      }
    },
    [getHeadlineChars],
  );

  const switchFlavour = useCallback(
    async (rawNextIndex: number) => {
      if (!assetsReadyRef.current || isTransitioningRef.current) return;
      const count = BALAJI_FLAVOURS.length;
      const nextIndex = ((rawNextIndex % count) + count) % count;
      if (nextIndex === currentIndexRef.current) return;

      isTransitioningRef.current = true;

      if (!flavourArtsRef.current[nextIndex]) {
        const pending = flavourPromisesRef.current[nextIndex];
        if (pending) {
          try {
            flavourArtsRef.current[nextIndex] = await pending;
          } catch {
            isTransitioningRef.current = false;
            return;
          }
        } else {
          isTransitioningRef.current = false;
          return;
        }
      }

      const nextFlavour = BALAJI_FLAVOURS[nextIndex];
      const currentFlavour = BALAJI_FLAVOURS[currentIndexRef.current];
      const gsap = gsapRef.current;

      if (reducedMotionRef.current || !gsap) {
        applyFlavourToDOM(nextIndex);
        if (bgBaseRef.current) bgBaseRef.current.style.background = bgGradient(nextFlavour);
        if (heroShellRef.current) heroShellRef.current.style.background = nextFlavour.c2;
        playTearAndBurstIn(nextIndex, false);
        return;
      }

      activeTimelineRef.current?.kill();

      const chars = getHeadlineChars();

      const pullTl = gsap.timeline({
        defaults: { ease: 'power3.in' },
        onComplete: () => {
          const { W, H, stageX, stageY, artS, artX, artY, scale } = layoutRef.current;
          const pCenterArtX = PACKET_BOX.x + PACKET_BOX.w / 2;
          const pCenterArtY = PACKET_BOX.y + PACKET_BOX.h / 2;
          const cx = stageX + (artX + pCenterArtX * artS) * scale;
          const cy = stageY + (artY + pCenterArtY * artS) * scale;
          const maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 40;

          const floodEl = bgFloodRef.current;
          if (floodEl) {
            gsap.killTweensOf(floodEl);
            floodEl.style.background = bgGradient(nextFlavour);
            floodEl.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;
            gsap.to(floodEl, {
              clipPath: `circle(${maxR}px at ${cx}px ${cy}px)`,
              duration: 0.86,
              ease: 'power2.inOut',
              onComplete: () => {
                if (bgBaseRef.current) {
                  bgBaseRef.current.style.background = bgGradient(nextFlavour);
                }
                if (heroShellRef.current) heroShellRef.current.style.background = nextFlavour.c2;
                floodEl.style.clipPath = 'circle(0px at 50% 50%)';
              },
            });
          }

          const tiltEl = packetTiltRef.current;
          if (tiltEl) {
            gsap.to(tiltEl, {
              scaleX: 0.04,
              scaleY: 0.9,
              rotation: 6,
              duration: 0.24,
              ease: 'power2.in',
              onComplete: () => {
                applyFlavourToDOM(nextIndex);
                if (packetTopRef.current) {
                  gsap.set(packetTopRef.current, { x: 0, y: 0, rotation: 0, scale: 1 });
                }
                if (packetFoilLipRef.current) {
                  gsap.set(packetFoilLipRef.current, { opacity: 0, scaleY: 0.15 });
                }
                gsap.to(tiltEl, {
                  scaleX: 1,
                  scaleY: 1,
                  rotation: -5.5,
                  duration: 0.28,
                  ease: 'power2.out',
                  onComplete: () => {
                    playTearAndBurstIn(nextIndex, false);
                  },
                });
              },
            });
          } else {
            applyFlavourToDOM(nextIndex);
            playTearAndBurstIn(nextIndex, false);
          }
        },
      });
      activeTimelineRef.current = pullTl;

      for (let i = 0; i < 9; i++) {
        const el = pieceAnimRefs.current[i];
        if (!el) continue;
        const p = currentFlavour.pieces[i];
        const dx = currentFlavour.mouth.x - (p.x + p.w / 2);
        const dy = currentFlavour.mouth.y - (p.y + p.h / 2);
        pullTl.to(
          el,
          {
            x: dx,
            y: dy,
            scale: 0.18,
            rotation: p.rot + 145,
            opacity: 0,
            duration: 0.4,
            ease: 'power2.in',
          },
          (8 - i) * 0.022,
        );
      }

      if (heroPieceAnimRef.current) {
        const h = currentFlavour.heroPiece;
        const dx = currentFlavour.mouth.x - (h.x + h.w / 2);
        const dy = currentFlavour.mouth.y - (h.y + h.h / 2);
        pullTl.to(
          heroPieceAnimRef.current,
          { x: dx, y: dy, scale: 0, rotation: h.rot + 75, opacity: 0, duration: 0.38 },
          0.02,
        );
      }

      if (chars.length > 0) {
        pullTl.to(chars, { yPercent: -115, rotation: -6, duration: 0.38, stagger: 0.016 }, 0);
      }

      if (stickerAnimRef.current) {
        pullTl.to(stickerAnimRef.current, { scale: 0, rotation: 160, duration: 0.32 }, 0);
      }

      const textTargets = [descTextRef.current, counterRef.current].filter(Boolean);
      if (textTargets.length > 0) {
        pullTl.to(textTargets, { y: -12, opacity: 0, duration: 0.24 }, 0);
      }

      if (packetTopRef.current) {
        pullTl.to(
          packetTopRef.current,
          { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.36, ease: 'power3.inOut' },
          0.16,
        );
      }
      if (packetFoilLipRef.current) {
        pullTl.to(
          packetFoilLipRef.current,
          { opacity: 0, scaleY: 0.15, duration: 0.22 },
          0.24,
        );
      }
    },
    [applyFlavourToDOM, getHeadlineChars, playTearAndBurstIn],
  );

  // Boot hero once first flavour & GSAP are ready
  useEffect(() => {
    let cancelled = false;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMqChange);

    if (bgBaseRef.current) {
      bgBaseRef.current.style.background = bgGradient(BALAJI_FLAVOURS[0]);
    }
    if (heroShellRef.current) {
      heroShellRef.current.style.background = BALAJI_FLAVOURS[0].c2;
      heroShellRef.current.style.setProperty('--ink', BALAJI_FLAVOURS[0].ink);
      heroShellRef.current.style.setProperty('--sticker', BALAJI_FLAVOURS[0].stickerBg);
    }
    updateLayout();

    const init = async () => {
      const firstPromise = flavourArtsRef.current[0]
        ? Promise.resolve(flavourArtsRef.current[0])
        : flavourPromisesRef.current[0];

      const [gsap, firstArt] = await Promise.all([
        waitForGsap(),
        firstPromise ?? Promise.resolve(null),
        waitForFonts(),
      ]);

      if (cancelled) return;
      gsapRef.current = gsap;
      if (firstArt) {
        flavourArtsRef.current[0] = firstArt;
      }

      applyFlavourToDOM(0);
      assetsReadyRef.current = Boolean(firstArt);
      artRef.current?.classList.add('ready');
      playTearAndBurstIn(0, true);
    };

    init().catch(() => {
      artRef.current?.classList.add('ready');
    });

    const onResize = () => updateLayout();
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('resize', onResize);
      activeTimelineRef.current?.kill();
    };
  }, [applyFlavourToDOM, playTearAndBurstIn, updateLayout]);

  // Idle float & pointer parallax loop
  useEffect(() => {
    let rafId = 0;
    let mxTarget = 0;
    let myTarget = 0;
    let mx = 0;
    let my = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const W = window.innerWidth || 1;
      const H = window.innerHeight || 1;
      mxTarget = e.clientX / W - 0.5;
      myTarget = e.clientY / H - 0.5;
    };
    const onPointerLeave = () => {
      mxTarget = 0;
      myTarget = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    const setParallax = (el: HTMLElement | null, depth: number) => {
      if (!el) return;
      const tx = -mx * depth * 2;
      const ty = -my * depth * 1.4;
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    };

    const setFloat = (
      el: HTMLElement | null,
      t: number,
      amp: number,
      rot: number,
      phase: number,
      speed: number,
    ) => {
      if (!el) return;
      if (reducedMotionRef.current) {
        el.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
        return;
      }
      const a = t * speed + phase;
      const fx = Math.cos(a * 0.8) * amp * 0.5;
      const fy = Math.sin(a) * amp;
      const fr = Math.sin(a * 0.7) * rot;
      el.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0) rotate(${fr.toFixed(2)}deg)`;
    };

    const tick = (now: number) => {
      const t = (now - startTime) * 0.001;
      mx += (mxTarget - mx) * 0.06;
      my += (myTarget - my) * 0.06;

      setParallax(heroPiecePxRef.current, 18);
      setParallax(headlinePxRef.current, -5);
      setParallax(packetPxRef.current, 10);
      setParallax(stickerPxRef.current, 22);
      for (let i = 0; i < 9; i++) {
        setParallax(piecePxRefs.current[i], 10 + i * 2.5);
      }

      setFloat(heroPieceFltRef.current, t, 8.5, 4, 1.2, 0.58);
      setFloat(stickerFltRef.current, t, 3.2, 5, 0.4, 0.82);
      for (let i = 0; i < 9; i++) {
        const amp = 5 + (i % 3) * 2.5;
        const speed = 0.72 + (i % 4) * 0.14;
        setFloat(pieceFltRefs.current[i], t, amp, 5.5, i * 1.7, speed);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  // Keyboard arrows (only while hero is near top of viewport) & horizontal touch swipe inside hero
  useEffect(() => {
    let touchStartX: number | null = null;
    let touchStartY: number | null = null;
    let touchIgnored = false;
    const shell = heroShellRef.current;

    const onKeyDown = (e: KeyboardEvent) => {
      if (window.scrollY > window.innerHeight * 0.4) return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        void switchFlavour(currentIndexRef.current + 1);
      } else if (e.key === 'ArrowLeft') {
        void switchFlavour(currentIndexRef.current - 1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a')) {
        touchIgnored = true;
        return;
      }
      touchIgnored = false;
      const t = e.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchIgnored || touchStartX === null || touchStartY === null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      // Only switch flavour on deliberate horizontal swipes so vertical scroll works naturally
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        void switchFlavour(currentIndexRef.current + (dx < 0 ? 1 : -1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    shell?.addEventListener('touchstart', onTouchStart, { passive: true });
    shell?.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      shell?.removeEventListener('touchstart', onTouchStart);
      shell?.removeEventListener('touchend', onTouchEnd);
    };
  }, [switchFlavour]);

  const handlePacketClick = useCallback(() => {
    const gsap = gsapRef.current;
    if (!gsap || isTransitioningRef.current || reducedMotionRef.current) return;
    const flavour = BALAJI_FLAVOURS[currentIndexRef.current];

    if (packetTiltRef.current) {
      gsap.fromTo(
        packetTiltRef.current,
        { rotation: -10, scaleY: 0.94, scaleX: 1.04 },
        { rotation: -5.5, scaleY: 1, scaleX: 1, duration: 0.9, ease: 'elastic.out(1.2, 0.3)' },
      );
    }

    if (packetTopRef.current) {
      gsap.fromTo(
        packetTopRef.current,
        { rotation: -42, y: -124, x: 98 },
        { rotation: -32, y: -102, x: 86, duration: 0.95, ease: 'elastic.out(1.1, 0.35)' },
      );
    }

    for (let i = 0; i < 9; i++) {
      const el = pieceAnimRefs.current[i];
      if (!el) continue;
      const p = flavour.pieces[i];
      gsap.fromTo(
        el,
        { y: -26 - (i % 3) * 12, rotation: p.rot + (i % 2 === 0 ? 22 : -22) },
        { y: 0, rotation: p.rot, duration: 1.05, ease: 'elastic.out(1, 0.4)', delay: i * 0.022 },
      );
    }

    if (heroPieceAnimRef.current) {
      gsap.fromTo(
        heroPieceAnimRef.current,
        { y: -30, rotation: flavour.heroPiece.rot - 20 },
        { y: 0, rotation: flavour.heroPiece.rot, duration: 1.0, ease: 'elastic.out(1, 0.38)' },
      );
    }
  }, []);

  const handleRetear = useCallback(() => {
    if (!assetsReadyRef.current || isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    playTearAndBurstIn(currentIndexRef.current, false);
  }, [playTearAndBurstIn]);

  const handleQtyDelta = useCallback((delta: number) => {
    const next = Math.max(1, Math.min(9, qtyRef.current + delta));
    if (next === qtyRef.current) return;
    setQty(next);
    const gsap = gsapRef.current;
    if (gsap && qtyNumRef.current && !reducedMotionRef.current) {
      gsap.fromTo(qtyNumRef.current, { scale: 1.5 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' });
    }
  }, []);

  const handleAddToPack = useCallback(() => {
    const addedQty = qtyRef.current;
    const flavourIdx = currentIndexRef.current;
    const flavour = BALAJI_FLAVOURS[flavourIdx];
    const art = flavourArtsRef.current[flavourIdx];
    const gsap = gsapRef.current;
    const addBtn = addBtnRef.current;
    const cartBtn = document.querySelector('[data-nav-cart="true"]') as HTMLElement | null;
    const flyLayer = flyLayerRef.current;

    const commitToBag = () => {
      onAddFlavourToCart(flavourIdx, addedQty);
      setQty(1);
      if (gsap && cartBtn && !reducedMotionRef.current) {
        gsap.fromTo(cartBtn, { scale: 1.14 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
      }
    };

    if (!gsap || !art || !addBtn || !cartBtn || !flyLayer || reducedMotionRef.current) {
      commitToBag();
      return;
    }

    const startRect = addBtn.getBoundingClientRect();
    const endRect = cartBtn.getBoundingClientRect();
    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = endRect.left + endRect.width / 2;
    const endY = endRect.top + endRect.height / 2;
    const spawnCount = Math.min(5, addedQty);

    for (let i = 0; i < spawnCount; i++) {
      const pieceIdx = FLY_PIECE_INDICES[i % FLY_PIECE_INDICES.length];
      const cellIdx = flavour.pieces[pieceIdx].cell;
      const chipEl = document.createElement('div');
      chipEl.className = 'fly-chip';
      const canvas = cloneCanvas(art.cells[cellIdx]);
      chipEl.appendChild(canvas);

      const halfW = 34;
      const halfH = (68 * (canvas.height / Math.max(1, canvas.width))) / 2;
      chipEl.style.left = `${startX - halfW}px`;
      chipEl.style.top = `${startY - halfH}px`;
      flyLayer.appendChild(chipEl);

      const delay = i * 0.07;

      gsap.fromTo(chipEl, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.15, delay });
      gsap.to(chipEl, { x: endX - startX, duration: 0.8, delay, ease: 'power1.inOut' });
      gsap.to(chipEl, { y: endY - startY, duration: 0.8, delay, ease: 'back.in(1.1)' });
      gsap.to(chipEl, {
        rotation: 540,
        scale: 0.35,
        duration: 0.8,
        delay,
        ease: 'power1.in',
        onComplete: () => chipEl.remove(),
      });
    }

    gsap.delayedCall(0.8, commitToBag);
  }, [onAddFlavourToCart]);

  const sparkPositions = [
    { left: '28%', top: '20%', w: 9, h: 6, bg: '#f1f5f9' },
    { left: '38%', top: '19%', w: 8, h: 8, bg: activeFlavour.burstColor },
    { left: '49%', top: '21%', w: 10, h: 5, bg: '#e2e8f0' },
    { left: '58%', top: '19%', w: 8, h: 8, bg: activeFlavour.burstAccent },
    { left: '66%', top: '20%', w: 11, h: 6, bg: '#ffffff' },
    { left: '72%', top: '19%', w: 8, h: 6, bg: activeFlavour.burstColor },
    { left: '44%', top: '20%', w: 7, h: 7, bg: activeFlavour.burstAccent },
  ];

  return (
    <section ref={heroShellRef} className="hero-shell" aria-label="Balaji Wafers hero">
      <div ref={sbProbeRef} className="sb-probe" aria-hidden="true" />
      <div ref={bgBaseRef} className="bg-layer bg-base" aria-hidden="true" />
      <div ref={bgFloodRef} className="bg-layer bg-flood" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div ref={stageRef} className="stage">
        <div ref={artRef} className="art">
          {/* 1. Floating hero ingredient */}
          <div
            ref={heroPiecePxRef}
            className="art-item"
            style={{
              left: BALAJI_FLAVOURS[0].heroPiece.x,
              top: BALAJI_FLAVOURS[0].heroPiece.y,
              width: BALAJI_FLAVOURS[0].heroPiece.w,
              height: BALAJI_FLAVOURS[0].heroPiece.h,
            }}
          >
            <div ref={heroPieceAnimRef} className="art-anim">
              <div ref={heroPieceFltRef} className="art-flt">
                <span ref={heroPieceSlotRef} className="sprite-slot hero-shadow" />
              </div>
            </div>
          </div>

          {/* 2. Tilted display headline */}
          <div ref={headlinePxRef} className="headline-wrap" style={{ left: 56, top: 164 }}>
            <h1 ref={headlineRef} className="headline" style={{ fontSize: 148 }}>
              <span className="hl-line">
                {Array.from(BALAJI_FLAVOURS[0].lines[0]).map((ch, idx) => (
                  <span key={idx} className="hl-char">
                    {ch}
                  </span>
                ))}
              </span>
              <span className="hl-line hl-line-2">
                {Array.from(BALAJI_FLAVOURS[0].lines[1]).map((ch, idx) => (
                  <span key={idx} className="hl-char">
                    {ch}
                  </span>
                ))}
              </span>
            </h1>
          </div>

          {/* 4. Nine photorealistic snack pieces */}
          {BALAJI_FLAVOURS[0].pieces.map((p, i) => (
            <div
              key={i}
              ref={(el) => {
                piecePxRefs.current[i] = el;
              }}
              className="art-item"
              style={{ left: p.x, top: p.y, width: p.w, height: p.h, zIndex: i < 5 ? 4 : 3 }}
            >
              <div
                ref={(el) => {
                  pieceAnimRefs.current[i] = el;
                }}
                className="art-anim"
              >
                <div
                  ref={(el) => {
                    pieceFltRefs.current[i] = el;
                  }}
                  className="art-flt"
                >
                  <span
                    ref={(el) => {
                      pieceSlotRefs.current[i] = el;
                    }}
                    className="sprite-slot chip-shadow"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* 5. Balaji packet wrapper */}
          <div
            ref={packetPxRef}
            className="art-item"
            style={{
              left: PACKET_BOX.x,
              top: PACKET_BOX.y,
              width: PACKET_BOX.w,
              height: PACKET_BOX.h,
              zIndex: 5,
            }}
          >
            <div
              className="packet-hitbox"
              role="button"
              tabIndex={0}
              aria-label={`Tap ${activeFlavour.name} packet to crunch chips`}
              onClick={handlePacketClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handlePacketClick();
                }
              }}
            >
              <div ref={packetTiltRef} className="packet-tilt">
                <div
                  ref={packetFoilLipRef}
                  className="packet-foil-lip"
                  style={{
                    top: `${BALAJI_FLAVOURS[0].lipTopPct}%`,
                    left: `${BALAJI_FLAVOURS[0].lipLeftPct}%`,
                    width: `${BALAJI_FLAVOURS[0].lipWidthPct}%`,
                  }}
                  aria-hidden="true"
                />
                <div
                  ref={packetBodyRef}
                  className="packet-body-layer"
                  style={{ clipPath: BALAJI_FLAVOURS[0].tearBodyClip }}
                >
                  <span ref={packetBodySlotRef} className="sprite-slot" />
                </div>
                <div
                  ref={packetTopRef}
                  className="packet-top-layer"
                  style={{ clipPath: BALAJI_FLAVOURS[0].tearTopClip }}
                >
                  <span ref={packetTopSlotRef} className="sprite-slot" />
                </div>
                {sparkPositions.map((sp, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      foilSparkRefs.current[i] = el;
                    }}
                    className="foil-spark"
                    style={{
                      left: sp.left,
                      top: sp.top,
                      width: sp.w,
                      height: sp.h,
                      background: sp.bg,
                      opacity: 0,
                    }}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 6. Starburst sticker */}
          <div
            ref={stickerPxRef}
            className="art-item"
            style={{ left: 1126, top: 382, width: 108, height: 108, zIndex: 6 }}
          >
            <div ref={stickerAnimRef} className="art-anim">
              <div ref={stickerFltRef} className="art-flt">
                <div className="sticker-inner">
                  <svg viewBox="-52 -52 104 104" aria-hidden="true">
                    <polygon
                      ref={stickerSvgPolyRef}
                      points={starburstPoints}
                      fill={BALAJI_FLAVOURS[0].stickerBg}
                    />
                  </svg>
                  <div className="sticker-text">
                    <span ref={stickerLine1Ref}>{BALAJI_FLAVOURS[0].sticker[0]}</span>
                    <span ref={stickerLine2Ref}>{BALAJI_FLAVOURS[0].sticker[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ui-label">
          <svg className="ui-label-star" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1 11.9 6.6 17.5 4.8 14.2 9.6 19 12.2 13.3 12.8 14.2 18.5 10 14.5 5.8 18.5 6.7 12.8 1 12.2 5.8 9.6 2.5 4.8 8.1 6.6Z" />
          </svg>
          <span>BALAJI WAFERS &amp; NAMKEEN</span>
          <span className="ui-label-rule" aria-hidden="true" />
          <span ref={counterRef} className="ui-label-counter">
            {BALAJI_FLAVOURS[0].indexLabel}
          </span>
        </div>

        <div className="ui-desc">
          <p ref={descTextRef} className="ui-desc-text">
            {BALAJI_FLAVOURS[0].description}
          </p>
          <div className="ui-desc-actions">
            <button
              type="button"
              className="ui-ingredients"
              onClick={() => onOpenIngredients(currentIndexRef.current)}
            >
              <span className="ui-ingredients-label">Ingredients &amp; nutrition</span>
              <span className="ui-ingredients-plus" aria-hidden="true">
                +
              </span>
            </button>
            <button type="button" className="ui-tear-hint" onClick={handleRetear}>
              <span>↻ Tear pack again</span>
            </button>
          </div>
        </div>

        <div className="ui-controls">
          <div className="ui-qty" aria-label="Quantity">
            <button
              type="button"
              className="ui-qty-btn"
              aria-label="Decrease quantity"
              onClick={() => handleQtyDelta(-1)}
            >
              −
            </button>
            <span ref={qtyNumRef} className="ui-qty-num">
              {qty}
            </span>
            <button
              type="button"
              className="ui-qty-btn"
              aria-label="Increase quantity"
              onClick={() => handleQtyDelta(1)}
            >
              +
            </button>
          </div>

          <button ref={addBtnRef} type="button" className="ui-add" onClick={handleAddToPack}>
            <span>Add to pack</span>
            <span className="ui-add-sep" aria-hidden="true" />
            <span className="ui-add-price">{formatInr(qty * UNIT_PRICE)}</span>
          </button>
        </div>

        <button
          type="button"
          className="ui-arrow ui-arrow-prev"
          aria-label="Previous flavour"
          onClick={() => void switchFlavour(currentIndexRef.current - 1)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 15l6-6 6 6" />
          </svg>
        </button>

        <div className="ui-selector" role="tablist" aria-label="Flavours">
          {BALAJI_FLAVOURS.map((flavour, i) => (
            <button
              key={flavour.id}
              type="button"
              role="tab"
              aria-selected={currentIndex === i}
              aria-label={flavour.name}
              className={`sel-btn${currentIndex === i ? ' active' : ''}`}
              onClick={() => void switchFlavour(i)}
            >
              <span className="sel-pack">
                <img src={flavour.packetUrl} alt={flavour.shortName} draggable={false} />
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="ui-arrow ui-arrow-next"
          aria-label="Next flavour"
          onClick={() => void switchFlavour(currentIndexRef.current + 1)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {onScrollExplore && (
          <button
            type="button"
            className="hero-scroll-cue"
            aria-label="Scroll to explore Balaji Wafers store"
            onClick={onScrollExplore}
          >
            <span>Explore</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        )}
      </div>

      <div ref={flyLayerRef} className="fly-layer" aria-hidden="true" />
    </section>
  );
}
