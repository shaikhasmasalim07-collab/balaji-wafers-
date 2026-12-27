import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Flame,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { BALAJI_FLAVOURS, bgGradient } from '../balajiData';
import { PreparedBalajiFlavour } from '../balajiAssets';
import {
  FLAVOUR_ID_TO_PRODUCT_ID,
  FLAVOUR_TASTE_PROFILES,
  PageRoute,
  ProductCategory,
  ProductItem,
  PRODUCTS,
  WHATSAPP_NUMBER,
} from '../storeData';
import { HeroSection } from '../components/HeroSection';
import { ProductCard } from '../components/ProductCard';
import { SnackCanvas } from '../components/SnackCanvas';
import { TiltCard } from '../components/TiltCard';
import { useParallaxOffset, useScrollReveal } from '../hooks/useMotion';

interface HomePageProps {
  flavourArts: (PreparedBalajiFlavour | null)[];
  flavourPromises: (Promise<PreparedBalajiFlavour> | null)[];
  cartCount: number;
  getCartQty: (productId: string) => number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onAddToCart: (productId: string, qty?: number) => void;
  onDecrementCart: (productId: string) => void;
  onAddFlavourToCart: (flavourIndex: number, qty: number) => void;
  onOpenCart: () => void;
  onNavigate: (route: PageRoute) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenIngredients: (flavourIndex: number) => void;
  onActiveFlavourChange: (idx: number) => void;
}

export function HomePage({
  flavourArts,
  flavourPromises,
  cartCount,
  getCartQty,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onDecrementCart,
  onAddFlavourToCart,
  onOpenCart,
  onNavigate,
  onSelectProduct,
  onOpenIngredients,
  onActiveFlavourChange,
}: HomePageProps) {
  const exploreRef = useRef<HTMLDivElement>(null);
  const [selectedCat, setSelectedCat] = useState<ProductCategory>('all');
  const [studioFlavourIdx, setStudioFlavourIdx] = useState(0);

  const [introRef, introVisible] = useScrollReveal<HTMLElement>(0.15);
  const [gridRef, gridVisible] = useScrollReveal<HTMLElement>(0.1);
  const [studioRef, studioVisible] = useScrollReveal<HTMLElement>(0.12);
  const [ctaRef, ctaVisible] = useScrollReveal<HTMLElement>(0.18);

  const parallaxY = useParallaxOffset(0.06);

  const studioFlavour = BALAJI_FLAVOURS[studioFlavourIdx];
  const studioArt = flavourArts[studioFlavourIdx];
  const studioProfile = FLAVOUR_TASTE_PROFILES[studioFlavour.id];

  const featuredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catOk = selectedCat === 'all' || p.category === selectedCat;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortTag.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && searchOk;
    }).slice(0, 6);
  }, [searchQuery, selectedCat]);

  const scrollToExplore = () => {
    exploreRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      {/* 100% UNCHANGED EXISTING HERO SECTION */}
      <HeroSection
        flavourArts={flavourArts}
        flavourPromises={flavourPromises}
        totalBagCount={cartCount}
        onAddFlavourToCart={onAddFlavourToCart}
        onOpenCart={onOpenCart}
        onNavigate={onNavigate}
        onOpenIngredients={onOpenIngredients}
        onActiveFlavourChange={onActiveFlavourChange}
        onScrollExplore={scrollToExplore}
      />

      {/* Rest of Home Page starts cleanly below the full-viewport hero */}
      <div ref={exploreRef} className="relative bg-[#f7f4ee] overflow-x-clip">

        {/* Ambient Floating Snack Chips with Scroll Parallax */}
        <div
          className="pointer-events-none absolute right-[-40px] top-[240px] z-0 h-44 w-44 opacity-25 md:opacity-45"
          style={{ transform: `translate3d(0, ${-parallaxY * 1.1}px, 0) rotate(-14deg)` }}
        >
          <SnackCanvas art={flavourArts[0]} cell={0} className="float-slow h-full w-full" />
        </div>
        <div
          className="pointer-events-none absolute left-[-30px] top-[680px] z-0 h-40 w-40 opacity-20 md:opacity-40"
          style={{ transform: `translate3d(0, ${parallaxY * 0.9}px, 0) rotate(18deg)` }}
        >
          <SnackCanvas art={flavourArts[2]} cell={2} className="float-alt h-full w-full" />
        </div>

        {/* Band 1: Brand Highlights */}
        <section
          ref={introRef}
          className={`relative z-10 mx-auto max-w-[1280px] px-5 pt-16 pb-10 md:px-8 reveal ${introVisible ? 'visible' : ''}`}
        >
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#21156e]">
                Rajkot&apos;s Favourite Crunch
              </p>
              <h2 className="max-w-xl text-3xl font-black tracking-tight text-[#161c2c] md:text-5xl">
                Five iconic flavours. One unmistakable snap.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="neu-pill inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 text-sm font-extrabold text-[#21156e] transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              Browse full catalog
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: '100% Real Potatoes',
                text: 'Farm-selected golden potatoes sliced crisp and cooked in fresh oil for zero soggy bites.',
                accent: '#f26a00',
              },
              {
                icon: Award,
                title: 'Trusted Since 1974',
                text: 'From a small Rajkot canteen to millions of tiffins, road trips, and movie nights.',
                accent: '#21156e',
              },
              {
                icon: Truck,
                title: 'Easy WhatsApp Order',
                text: 'Build your combo box in seconds and send your itemised snack order straight on WhatsApp.',
                accent: '#1fa855',
              },
            ].map((item, idx) => (
              <TiltCard
                key={item.title}
                maxTilt={5}
                className="neu-soft-box rounded-[28px] p-7"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md"
                  style={{ background: item.accent }}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-extrabold text-[#161c2c]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#1b2232]/68">{item.text}</p>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Band 2: Featured Products with Live Search & Filters */}
        <section
          ref={gridRef}
          className={`relative z-10 mx-auto max-w-[1280px] px-5 py-14 md:px-8 reveal ${gridVisible ? 'visible' : ''}`}
        >
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-[#161c2c] md:text-4xl">
                Popular packs &amp; combos
              </h2>
              <p className="mt-1 text-sm text-[#1b2232]/65">
                Hover cards to tilt · Click any pack for ingredients &amp; nutrition
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Compact search */}
              <div className="neu-input-wrap flex items-center rounded-full px-4 py-2">
                <Search className="h-4 w-4 text-[#21156e]/65" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Find a snack..."
                  className="ml-2 w-36 bg-transparent text-sm font-medium text-[#161c2c] outline-none placeholder:text-[#1b2232]/45 sm:w-44"
                />
              </div>

              {/* Category filter pills */}
              <div className="flex flex-wrap gap-1.5 rounded-full bg-white/65 p-1.5 shadow-[inset_2px_2px_8px_rgba(16,22,36,0.06)]">
                {(['all', 'wafers', 'snacks', 'namkeen', 'combos'] as ProductCategory[]).map(
                  (cat) => {
                    const active = selectedCat === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCat(cat)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold capitalize transition-all cursor-pointer border-0 ${
                          active
                            ? 'bg-[#21156e] text-[#fff8ef] shadow-md'
                            : 'bg-transparent text-[#1b2232]/72 hover:text-[#21156e]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="glass-card rounded-[28px] p-10 text-center">
              <p className="mb-3 text-base font-bold text-[#161c2c]">
                No snacks match &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setSelectedCat('all');
                }}
                className="neu-pill px-5 py-2.5 text-xs font-extrabold text-[#21156e] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cartQty={getCartQty(product.id)}
                  onAdd={(id) => onAddToCart(id, 1)}
                  onDecrement={onDecrementCart}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 rounded-full bg-[#21156e] px-7 py-3.5 text-sm font-extrabold text-[#fff8ef] shadow-[0_14px_28px_rgba(33,21,110,0.24)] transition-transform hover:-translate-y-0.5 cursor-pointer border-0"
            >
              View all {PRODUCTS.length} products
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Band 3: Interactive Flavour Switcher Studio */}
        <section
          ref={studioRef}
          className={`relative z-10 mx-auto max-w-[1280px] px-5 py-14 md:px-8 reveal ${studioVisible ? 'visible' : ''}`}
        >
          <div
            className="relative overflow-hidden rounded-[36px] p-7 shadow-[0_28px_60px_rgba(16,22,36,0.14)] transition-all duration-700 md:p-12"
            style={{ background: bgGradient(studioFlavour) }}
          >
            {/* Soft glass overlay sheet */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/10" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
              {/* Left: Flavour Controls + Taste Profile */}
              <div>
                <p
                  className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em]"
                  style={{ color: studioFlavour.ink }}
                >
                  Interactive Flavour Studio
                </p>
                <h2
                  className="mb-3 font-black uppercase leading-[0.95] tracking-tight"
                  style={{
                    fontFamily: '"Archivo", sans-serif',
                    fontStyle: 'italic',
                    fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                    color: studioFlavour.headlineColor,
                    textShadow: studioFlavour.headlineShadow,
                  }}
                >
                  {studioFlavour.name}
                </h2>
                <p
                  className="mb-6 max-w-md text-[15px] font-medium leading-relaxed"
                  style={{ color: studioFlavour.ink }}
                >
                  {studioProfile.tagline}
                </p>

                {/* Flavour selector pills */}
                <div className="mb-7 flex flex-wrap gap-2.5">
                  {BALAJI_FLAVOURS.map((f, idx) => {
                    const active = idx === studioFlavourIdx;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setStudioFlavourIdx(idx)}
                        className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-extrabold transition-all duration-200 cursor-pointer border-0 ${
                          active
                            ? 'bg-white text-[#161c2c] shadow-[0_10px_22px_rgba(0,0,0,0.16)] scale-105'
                            : 'bg-white/45 text-[#161c2c] hover:bg-white/75 backdrop-blur-md'
                        }`}
                      >
                        <img
                          src={f.packetUrl}
                          alt={f.shortName}
                          className="h-6 w-6 object-contain"
                        />
                        {f.shortName}
                      </button>
                    );
                  })}
                </div>

                {/* Glass Taste Meter Card */}
                <div className="mb-7 rounded-[24px] bg-white/60 p-5 backdrop-blur-xl ring-1 ring-white/75">
                  <div className="space-y-3">
                    {[
                      ['Crunch Level', studioProfile.crunch, '#21156e'],
                      ['Spice Heat', studioProfile.spice, '#e52329'],
                      ['Tangy Masala', studioProfile.tang, '#f26a00'],
                    ].map(([label, val, color]) => (
                      <div key={label as string}>
                        <div className="mb-1 flex justify-between text-xs font-extrabold text-[#161c2c]">
                          <span>{label}</span>
                          <span className="tabular-nums">{val}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#161c2c]/10">
                          <div
                            className="h-full rounded-full transition-all duration-700 ease-out"
                            style={{ width: `${val}%`, background: color as string }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onAddToCart(FLAVOUR_ID_TO_PRODUCT_ID[studioFlavour.id], 1)}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#fff8ef] px-6 text-sm font-extrabold text-[#161c2c] shadow-[0_12px_26px_rgba(0,0,0,0.16)] transition-transform hover:-translate-y-0.5 cursor-pointer border-0"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add pack · ₹20
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('flavours')}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#161c2c]/15 px-6 text-sm font-extrabold backdrop-blur-md transition-colors hover:bg-[#161c2c] hover:text-white cursor-pointer border-0"
                    style={{ color: studioFlavour.ink }}
                  >
                    <Flame className="h-4 w-4" />
                    Explore all flavours
                  </button>
                </div>
              </div>

              {/* Right: Packet + Orbiting Real Extracted Ingredients */}
              <div className="relative flex min-h-[340px] items-center justify-center">
                {/* Floating ingredient cutouts */}
                <div className="pointer-events-none absolute left-2 top-2 h-24 w-24 md:left-6 md:h-28 md:w-28">
                  <SnackCanvas
                    art={studioArt}
                    cell={studioFlavour.pieces[0].cell}
                    className="float-slow h-full w-full chip-shadow"
                  />
                </div>
                <div className="pointer-events-none absolute right-2 top-6 h-20 w-20 md:right-6 md:h-24 md:w-24">
                  <SnackCanvas
                    art={studioArt}
                    cell={studioFlavour.heroPiece.cell}
                    className="float-alt h-full w-full chip-shadow"
                  />
                </div>
                <div className="pointer-events-none absolute bottom-4 left-6 h-20 w-20 md:h-24 md:w-24">
                  <SnackCanvas
                    art={studioArt}
                    cell={studioFlavour.pieces[2].cell}
                    className="float-alt h-full w-full chip-shadow"
                  />
                </div>
                <div className="pointer-events-none absolute bottom-6 right-6 h-24 w-24 md:h-28 md:w-28">
                  <SnackCanvas
                    art={studioArt}
                    cell={studioFlavour.pieces[3].cell}
                    className="float-slow h-full w-full chip-shadow"
                  />
                </div>

                {/* Central Packet */}
                <img
                  key={studioFlavour.id}
                  src={studioFlavour.packetUrl}
                  alt={studioFlavour.name}
                  className="flavour-swap relative z-10 h-64 w-auto object-contain drop-shadow-[0_26px_36px_rgba(0,0,0,0.28)] md:h-80"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Band 4: WhatsApp Quick Order CTA */}
        <section
          ref={ctaRef}
          className={`relative z-10 mx-auto max-w-[1280px] px-5 pt-6 pb-8 md:px-8 reveal ${ctaVisible ? 'visible' : ''}`}
        >
          <div className="glass-card flex flex-col items-start justify-between gap-6 rounded-[32px] p-8 md:flex-row md:items-center md:p-10">
            <div>
              <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#1fa855]">
                Direct WhatsApp Ordering
              </p>
              <h2 className="mb-2 text-2xl font-black tracking-tight text-[#161c2c] md:text-3xl">
                Hosting a match night or road trip?
              </h2>
              <p className="max-w-xl text-sm text-[#1b2232]/68">
                Mix your favourite Balaji wafers &amp; namkeen packs in the cart and send your
                order straight to WhatsApp with free delivery above ₹199.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Balaji Wafers! I want to order a Movie Night Crunch Box.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#1fa855] px-6 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(31,168,85,0.26)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={onOpenCart}
                className="neu-pill h-12 whitespace-nowrap px-6 text-sm font-extrabold text-[#21156e] cursor-pointer"
              >
                Open Cart ({cartCount})
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
