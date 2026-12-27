import { useState } from 'react';
import { Flame, MessageCircle, ShoppingBag, Sparkles } from 'lucide-react';
import { BALAJI_FLAVOURS, bgGradient, buildStarburstPoints } from '../balajiData';
import { PreparedBalajiFlavour } from '../balajiAssets';
import {
  FLAVOUR_ID_TO_PRODUCT_ID,
  FLAVOUR_TASTE_PROFILES,
  WHATSAPP_NUMBER,
} from '../storeData';
import { SnackCanvas } from '../components/SnackCanvas';
import { TiltCard } from '../components/TiltCard';
import { useScrollReveal } from '../hooks/useMotion';

interface FlavoursPageProps {
  flavourArts: (PreparedBalajiFlavour | null)[];
  initialIndex?: number;
  onAddToCart: (productId: string, qty?: number) => void;
}

const STAR_POINTS = buildStarburstPoints(32, 51, 43);

export function FlavoursPage({
  flavourArts,
  initialIndex = 0,
  onAddToCart,
}: FlavoursPageProps) {
  const [selectedIdx, setSelectedIdx] = useState(initialIndex);
  const [compareRef, compareVisible] = useScrollReveal<HTMLElement>(0.12);

  const flavour = BALAJI_FLAVOURS[selectedIdx];
  const art = flavourArts[selectedIdx];
  const profile = FLAVOUR_TASTE_PROFILES[flavour.id];
  const productId = FLAVOUR_ID_TO_PRODUCT_ID[flavour.id];

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Balaji Wafers! I would like to order:\n• ${flavour.name} (${flavour.weight}) × 2 = ₹40`,
  )}`;

  return (
    <div className="mx-auto max-w-[1280px] px-5 pt-10 pb-12 md:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#21156e]">
            Signature Lineup
          </p>
          <h1 className="text-4xl font-black tracking-tight text-[#161c2c] md:text-5xl">
            Interactive Flavour Lab
          </h1>
          <p className="mt-2 max-w-xl text-[15px] text-[#1b2232]/68">
            Switch between all five Balaji classics to inspect their matching wrappers, colours,
            real ingredients, spice heat, and crunch profiles.
          </p>
        </div>
      </div>

      {/* Tactile Flavour Switcher Strip */}
      <div className="glass-card mb-8 flex gap-3 overflow-x-auto rounded-[28px] p-3">
        {BALAJI_FLAVOURS.map((f, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`flex shrink-0 items-center gap-3 rounded-[22px] px-4 py-3 text-left transition-all duration-300 cursor-pointer border-0 ${
                active
                  ? 'scale-[1.02] shadow-[0_14px_28px_rgba(0,0,0,0.14)]'
                  : 'bg-white/60 hover:bg-white'
              }`}
              style={
                active
                  ? { background: bgGradient(f), color: f.ink }
                  : { color: '#161c2c' }
              }
            >
              <img
                src={f.packetUrl}
                alt={f.shortName}
                className="h-12 w-12 object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)]"
              />
              <div>
                <div className="text-[11px] font-extrabold opacity-70 tabular-nums">
                  {f.indexLabel}
                </div>
                <div className="whitespace-nowrap text-sm font-black">{f.shortName}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Dynamic Flavour Showcase */}
      <div
        className="relative mb-14 overflow-hidden rounded-[36px] p-7 shadow-[0_28px_60px_rgba(16,22,36,0.16)] transition-all duration-700 md:p-12"
        style={{ background: bgGradient(flavour) }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/22 via-transparent to-black/10" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Packet + Real Extracted Floating Ingredients */}
          <div className="relative flex min-h-[380px] items-center justify-center lg:col-span-6">
            {/* Orbiting extracted transparent snack chips/ingredients */}
            <div className="pointer-events-none absolute left-0 top-6 h-24 w-24 md:left-4 md:h-28 md:w-28">
              <SnackCanvas
                art={art}
                cell={flavour.pieces[0].cell}
                className="float-slow h-full w-full chip-shadow"
              />
            </div>
            <div className="pointer-events-none absolute right-2 top-2 h-24 w-24 md:right-6 md:h-28 md:w-28">
              <SnackCanvas
                art={art}
                cell={flavour.heroPiece.cell}
                className="float-alt h-full w-full chip-shadow"
              />
            </div>
            <div className="pointer-events-none absolute bottom-10 left-4 h-20 w-20 md:h-24 md:w-24">
              <SnackCanvas
                art={art}
                cell={flavour.pieces[2].cell}
                className="float-alt h-full w-full chip-shadow"
              />
            </div>
            <div className="pointer-events-none absolute bottom-6 right-4 h-24 w-24 md:right-8 md:h-28 md:w-28">
              <SnackCanvas
                art={art}
                cell={flavour.pieces[4].cell}
                className="float-slow h-full w-full chip-shadow"
              />
            </div>
            <div className="pointer-events-none absolute left-1/3 top-0 h-16 w-16 md:h-20 md:w-20">
              <SnackCanvas
                art={art}
                cell={flavour.pieces[6].cell}
                className="float-slow h-full w-full chip-shadow"
              />
            </div>

            {/* Starburst Sticker */}
            <div className="absolute right-4 bottom-2 z-20 h-24 w-24 md:right-12 md:bottom-4">
              <svg viewBox="-52 -52 104 104" className="h-full w-full drop-shadow-lg" aria-hidden="true">
                <polygon points={STAR_POINTS} fill={flavour.stickerBg} />
              </svg>
              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center text-[15px] font-black italic uppercase leading-none text-[#fff8ec]"
                style={{ fontFamily: '"Archivo", sans-serif', transform: 'rotate(-6deg)' }}
              >
                <span>{flavour.sticker[0]}</span>
                <span>{flavour.sticker[1]}</span>
              </div>
            </div>

            <img
              key={flavour.id}
              src={flavour.packetUrl}
              alt={flavour.name}
              className="flavour-swap relative z-10 h-72 w-auto object-contain drop-shadow-[0_28px_38px_rgba(0,0,0,0.3)] md:h-[360px]"
            />
          </div>

          {/* Info + Ingredients + Nutrition */}
          <div className="lg:col-span-6">
            <div
              className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em]"
              style={{ color: flavour.ink }}
            >
              {flavour.indexLabel} · {flavour.weight} Pack
            </div>
            <h2
              className="mb-3 font-black uppercase leading-[0.95] tracking-tight"
              style={{
                fontFamily: '"Archivo", sans-serif',
                fontStyle: 'italic',
                fontSize: 'clamp(2.3rem, 4.8vw, 3.6rem)',
                color: flavour.headlineColor,
                textShadow: flavour.headlineShadow,
              }}
            >
              {flavour.name}
            </h2>
            <p
              className="mb-6 text-[15.5px] font-medium leading-relaxed"
              style={{ color: flavour.ink }}
            >
              {flavour.description}
            </p>

            {/* Glass Taste Profile Card */}
            <div className="mb-5 rounded-[24px] bg-white/65 p-5 backdrop-blur-xl ring-1 ring-white/75">
              <div className="mb-3 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#161c2c]">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-[#e52329]" />
                  Taste Profile
                </span>
                <span className="inline-flex items-center gap-1 text-[#21156e]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Pairs with: {profile.pairing.split(' or ')[0]}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ['Crunch', profile.crunch, '#21156e'],
                  ['Spice', profile.spice, '#e52329'],
                  ['Tang', profile.tang, '#f26a00'],
                ].map(([label, val, color]) => (
                  <div key={label as string}>
                    <div className="mb-1 flex justify-between text-xs font-extrabold text-[#161c2c]">
                      <span>{label}</span>
                      <span className="tabular-nums">{val}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#161c2c]/12">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${val}%`, background: color as string }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ingredients & Nutrition Panel */}
            <div className="mb-6 rounded-[24px] bg-white/72 p-5 backdrop-blur-xl ring-1 ring-white/75">
              <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#21156e]">
                Ingredients
              </div>
              <p className="mb-3 text-xs leading-relaxed text-[#1b2232]/78">
                {flavour.ingredients}
              </p>
              <div className="grid grid-cols-5 gap-2 border-t border-[#161c2c]/10 pt-3 text-center text-[11px]">
                {[
                  ['Energy', flavour.nutrition.energy],
                  ['Protein', flavour.nutrition.protein],
                  ['Carbs', flavour.nutrition.carbs],
                  ['Fat', flavour.nutrition.fat],
                  ['Sodium', flavour.nutrition.sodium],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div className="font-semibold text-[#1b2232]/55">{k}</div>
                    <div className="mt-0.5 font-black text-[#161c2c] tabular-nums">{v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(productId, 1)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#fff8ef] px-7 text-sm font-extrabold text-[#161c2c] shadow-[0_12px_24px_rgba(0,0,0,0.16)] transition-transform hover:-translate-y-0.5 cursor-pointer border-0"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to cart · ₹{flavour.price}
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1fa855] px-6 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(31,168,85,0.28)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* All 5 Flavour Cards Quick Compare */}
      <section
        ref={compareRef}
        className={`reveal ${compareVisible ? 'visible' : ''}`}
      >
        <h2 className="mb-6 text-2xl font-black tracking-tight text-[#161c2c] md:text-3xl">
          Compare all five wrappers
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {BALAJI_FLAVOURS.map((f, idx) => {
            const active = idx === selectedIdx;
            const p = FLAVOUR_TASTE_PROFILES[f.id];
            return (
              <TiltCard
                key={f.id}
                maxTilt={7}
                onClick={() => {
                  setSelectedIdx(idx);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`cursor-pointer rounded-[26px] p-4 transition-all ${
                  active
                    ? 'ring-2 ring-[#21156e] bg-white shadow-[0_18px_36px_rgba(33,21,110,0.16)]'
                    : 'neu-soft-box'
                }`}
              >
                <div
                  className="mb-3 flex h-36 items-center justify-center rounded-2xl p-3"
                  style={{ background: bgGradient(f) }}
                >
                  <img
                    src={f.packetUrl}
                    alt={f.shortName}
                    className="h-28 w-auto object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.24)]"
                  />
                </div>
                <div className="text-sm font-black text-[#161c2c]">{f.shortName}</div>
                <div className="mt-1 flex items-center justify-between text-xs font-semibold text-[#1b2232]/60 tabular-nums">
                  <span>Spice {p.spice}%</span>
                  <span>Crunch {p.crunch}%</span>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
