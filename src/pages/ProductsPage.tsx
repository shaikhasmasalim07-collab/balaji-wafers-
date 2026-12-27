import { useMemo, useState } from 'react';
import { Flame, Search, SlidersHorizontal, X } from 'lucide-react';
import { PreparedBalajiFlavour } from '../balajiAssets';
import { ProductCategory, ProductItem, PRODUCTS } from '../storeData';
import { ProductCard } from '../components/ProductCard';
import { SnackCanvas } from '../components/SnackCanvas';
import { useParallaxOffset, useScrollReveal } from '../hooks/useMotion';

interface ProductsPageProps {
  flavourArts: (PreparedBalajiFlavour | null)[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  getCartQty: (productId: string) => number;
  onAddToCart: (productId: string, qty?: number) => void;
  onDecrementCart: (productId: string) => void;
  onSelectProduct: (product: ProductItem) => void;
}

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'spice';

export function ProductsPage({
  flavourArts,
  searchQuery,
  onSearchChange,
  getCartQty,
  onAddToCart,
  onDecrementCart,
  onSelectProduct,
}: ProductsPageProps) {
  const [category, setCategory] = useState<ProductCategory>('all');
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [sort, setSort] = useState<SortMode>('featured');

  const [headerRef, headerVisible] = useScrollReveal<HTMLDivElement>(0.1);
  const parallax = useParallaxOffset(0.05);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = category === 'all' || p.category === category;
      const spiceOk = !spicyOnly || p.spiceLevel >= 3;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortTag.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && spiceOk && qOk;
    });

    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sort === 'spice') return [...list].sort((a, b) => b.spiceLevel - a.spiceLevel);
    return list;
  }, [category, searchQuery, sort, spicyOnly]);

  return (
    <div className="relative mx-auto max-w-[1280px] px-5 pt-10 pb-12 md:px-8 overflow-x-clip">
      {/* Floating parallax chips */}
      <div
        className="pointer-events-none absolute right-[-20px] top-12 z-0 h-36 w-36 opacity-25 md:opacity-45"
        style={{ transform: `translate3d(0, ${-parallax}px, 0) rotate(14deg)` }}
      >
        <SnackCanvas art={flavourArts[1]} cell={0} className="float-slow h-full w-full" />
      </div>
      <div
        className="pointer-events-none absolute left-[-24px] top-96 z-0 h-36 w-36 opacity-20 md:opacity-35"
        style={{ transform: `translate3d(0, ${parallax * 0.8}px, 0) rotate(-18deg)` }}
      >
        <SnackCanvas art={flavourArts[4]} cell={1} className="float-alt h-full w-full" />
      </div>

      {/* Header */}
      <div
        ref={headerRef}
        className={`relative z-10 mb-10 reveal ${headerVisible ? 'visible' : ''}`}
      >
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#21156e]">
          Balaji Store
        </p>
        <h1 className="mb-3 text-4xl font-black tracking-tight text-[#161c2c] md:text-5xl">
          All wafers, snacks &amp; combos
        </h1>
        <p className="max-w-xl text-[15px] text-[#1b2232]/68">
          Search across single packs, family XL bags, and curated party boxes. Add straight to
          your cart and order instantly on WhatsApp.
        </p>
      </div>

      {/* Glass Filter Bar */}
      <div className="glass-card relative z-10 mb-10 flex flex-col gap-4 rounded-[28px] p-4 lg:flex-row lg:items-center lg:justify-between lg:p-5">
        {/* Search Input */}
        <div className="neu-input-wrap flex flex-1 items-center rounded-full px-4 py-2.5 lg:max-w-sm">
          <Search className="h-4 w-4 shrink-0 text-[#21156e]/70" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Crunchex, Wheelos, combo..."
            className="ml-2.5 w-full bg-transparent text-sm font-medium text-[#161c2c] outline-none placeholder:text-[#1b2232]/45"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onSearchChange('')}
              className="bg-transparent border-0 p-1 text-[#1b2232]/50 hover:text-[#161c2c] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'wafers', 'snacks', 'namkeen', 'combos'] as ProductCategory[]).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold capitalize transition-all cursor-pointer border-0 ${
                  active
                    ? 'bg-[#21156e] text-[#fff8ef] shadow-md'
                    : 'bg-white/65 text-[#1b2232]/75 hover:bg-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Spice toggle & Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSpicyOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-all cursor-pointer border-0 ${
              spicyOnly
                ? 'bg-[#d71920] text-white shadow-md'
                : 'bg-white/65 text-[#1b2232]/75 hover:bg-white'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            Spicy+
          </button>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3.5 py-2 text-xs font-bold text-[#1b2232] ring-1 ring-[#161c2c]/8">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#21156e]" />
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="bg-transparent text-xs font-extrabold outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="spice">Spice Level</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="relative z-10 mb-5 flex items-center justify-between text-xs font-bold text-[#1b2232]/60">
        <span className="tabular-nums">
          Showing {filtered.length} of {PRODUCTS.length} products
        </span>
        {(category !== 'all' || spicyOnly || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSpicyOnly(false);
              onSearchChange('');
              setSort('featured');
            }}
            className="text-[#21156e] underline underline-offset-4 cursor-pointer bg-transparent border-0 p-0"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card relative z-10 rounded-[32px] p-14 text-center">
          <h2 className="mb-2 text-xl font-black text-[#161c2c]">No snacks found</h2>
          <p className="mb-5 text-sm text-[#1b2232]/65">
            Try searching for &ldquo;Chilli&rdquo;, &ldquo;Salted&rdquo;, &ldquo;Wheelos&rdquo;,
            or &ldquo;Combo&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSpicyOnly(false);
              onSearchChange('');
            }}
            className="rounded-full bg-[#21156e] px-6 py-3 text-sm font-extrabold text-white cursor-pointer border-0"
          >
            Show all products
          </button>
        </div>
      ) : (
        <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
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
    </div>
  );
}
