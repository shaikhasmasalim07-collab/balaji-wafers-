import { Flame, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ProductItem } from '../storeData';
import { TiltCard } from './TiltCard';

interface ProductCardProps {
  product: ProductItem;
  cartQty: number;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onSelect: (product: ProductItem) => void;
}

export function ProductCard({
  product,
  cartQty,
  onAdd,
  onDecrement,
  onSelect,
}: ProductCardProps) {
  const isCombo = product.packetUrls.length > 1;

  return (
    <TiltCard
      maxTilt={6}
      className="neu-product-card group relative flex h-full flex-col overflow-hidden rounded-[28px] p-5"
    >
      {/* Visual Stage */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative mb-4 flex h-52 w-full items-center justify-center overflow-hidden rounded-[22px] border-0 p-4 cursor-pointer transition-colors"
        style={{ background: product.bgTint }}
        aria-label={`View ${product.name} details`}
      >
        {/* Subtle radial highlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at 50% 42%, rgba(255,255,255,0.75) 0%, transparent 68%)`,
          }}
        />

        {isCombo ? (
          <div className="relative flex h-full w-full items-center justify-center">
            {product.packetUrls.map((url, idx) => {
              const count = product.packetUrls.length;
              const mid = (count - 1) / 2;
              const offset = idx - mid;
              return (
                <img
                  key={url + idx}
                  src={url}
                  alt={product.name}
                  draggable={false}
                  className="absolute h-[84%] w-auto object-contain transition-transform duration-500 ease-out drop-shadow-[0_14px_18px_rgba(0,0,0,0.2)]"
                  style={{
                    transform: `translateX(${offset * 42}px) rotate(${offset * 11}deg) scale(${idx === Math.floor(mid) ? 1.04 : 0.92})`,
                    zIndex: idx === Math.floor(mid) ? 3 : idx,
                  }}
                />
              );
            })}
          </div>
        ) : (
          <img
            src={product.packetUrls[0]}
            alt={product.name}
            draggable={false}
            className="relative z-10 h-[92%] w-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.22)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:-rotate-3"
          />
        )}
      </button>

      {/* Metadata */}
      <div className="flex flex-1 flex-col">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#1b2232]/60">
          <span className="truncate">{product.shortTag}</span>
          <span className="shrink-0 tabular-nums">{product.weight}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mb-2 text-left text-[19px] font-extrabold leading-snug tracking-tight text-[#161c2c] transition-colors group-hover:text-[#21156e] bg-transparent border-0 p-0 cursor-pointer"
        >
          {product.name}
        </button>

        <p className="mb-4 line-clamp-2 text-[13.5px] leading-relaxed text-[#1b2232]/68">
          {product.description}
        </p>

        {/* Quiet Spice & Badge Metadata (no pill clutter) */}
        <div className="mb-4 flex items-center gap-3 text-xs font-bold text-[#1b2232]/65">
          <span className="inline-flex items-center gap-1">
            <Flame
              className="h-3.5 w-3.5"
              style={{ color: product.spiceLevel >= 4 ? '#e52329' : product.accentColor }}
            />
            {product.spiceLevel <= 1
              ? 'Classic Salted'
              : product.spiceLevel === 2
                ? 'Mild Spice'
                : product.spiceLevel === 3
                  ? 'Tangy Masala'
                  : 'Bold & Spicy'}
          </span>
          {product.badge && (
            <>
              <span aria-hidden="true">·</span>
              <span style={{ color: product.accentColor }}>{product.badge}</span>
            </>
          )}
        </div>

        {/* Footer: Price + Add / Stepper */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-[22px] font-black tracking-tight text-[#161c2c] tabular-nums">
              ₹{product.price}
            </span>
            {product.compareAt && (
              <span className="text-xs font-semibold text-[#1b2232]/40 line-through tabular-nums">
                ₹{product.compareAt}
              </span>
            )}
          </div>

          {cartQty > 0 ? (
            <div className="flex items-center gap-1 rounded-full bg-[#21156e] p-1 text-[#fff8ef] shadow-[0_8px_18px_rgba(33,21,110,0.24)]">
              <button
                type="button"
                aria-label={`Remove one ${product.name}`}
                onClick={() => onDecrement(product.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25 cursor-pointer border-0 text-white"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-6 text-center text-sm font-black tabular-nums">
                {cartQty}
              </span>
              <button
                type="button"
                aria-label={`Add one more ${product.name}`}
                onClick={() => onAdd(product.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffe600] text-[#21156e] transition-transform hover:scale-105 cursor-pointer border-0"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAdd(product.id)}
              className="flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-[#21156e] px-5 text-sm font-extrabold text-[#fff8ef] shadow-[0_10px_20px_rgba(33,21,110,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1a105a] active:scale-95 cursor-pointer border-0"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add
            </button>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
