import { useState } from 'react';
import { Flame, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { BALAJI_FLAVOURS } from '../balajiData';
import { FLAVOUR_TASTE_PROFILES, ProductItem, WHATSAPP_NUMBER } from '../storeData';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddMultiple: (productId: string, qty: number) => void;
}

export function ProductModal({ product, onClose, onAddMultiple }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const flavour =
    product.flavourId === 'mixed'
      ? BALAJI_FLAVOURS[0]
      : BALAJI_FLAVOURS.find((f) => f.id === product.flavourId) ?? BALAJI_FLAVOURS[0];

  const profile = FLAVOUR_TASTE_PROFILES[flavour.id];

  const directWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Balaji Wafers! I want to order:\n• ${product.name} (${product.weight}) × ${qty} = ₹${product.price * qty}`,
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101624]/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-pop relative grid w-full max-w-[780px] overflow-hidden rounded-[32px] bg-[#fbf8f3] shadow-[0_32px_80px_rgba(16,22,36,0.28)] md:grid-cols-2">
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="neu-icon-btn absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Visual Pane */}
        <div
          className="relative flex min-h-[260px] items-center justify-center p-8"
          style={{
            background: `radial-gradient(120% 120% at 20% 10%, ${flavour.c1} 0%, ${flavour.c2} 95%)`,
          }}
        >
          {product.packetUrls.length > 1 ? (
            <div className="relative flex h-56 w-full items-center justify-center">
              {product.packetUrls.map((url, idx) => {
                const offset = idx - (product.packetUrls.length - 1) / 2;
                return (
                  <img
                    key={url + idx}
                    src={url}
                    alt={product.name}
                    className="absolute h-48 w-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.28)]"
                    style={{
                      transform: `translateX(${offset * 46}px) rotate(${offset * 12}deg)`,
                      zIndex: idx === 1 ? 3 : idx,
                    }}
                  />
                );
              })}
            </div>
          ) : (
            <img
              src={product.packetUrls[0]}
              alt={product.name}
              className="float-slow h-60 w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.28)]"
            />
          )}
        </div>

        {/* Content Pane */}
        <div className="flex max-h-[82vh] flex-col overflow-y-auto p-6 md:p-8">
          <div className="mb-1 text-xs font-extrabold uppercase tracking-widest text-[#21156e]">
            {product.shortTag} · {product.weight}
          </div>
          <h2 className="mb-2 text-2xl font-black tracking-tight text-[#161c2c]">
            {product.name}
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[#1b2232]/72">
            {product.description}
          </p>

          {/* Flavour Profile */}
          <div className="mb-4 flex items-center gap-3 text-xs font-bold text-[#1b2232]/72">
            <span className="inline-flex items-center gap-1">
              <Flame className="h-3.5 w-3.5 text-[#e52329]" />
              Spice {profile.spice}%
            </span>
            <span aria-hidden="true">·</span>
            <span>Crunch {profile.crunch}%</span>
            <span aria-hidden="true">·</span>
            <span>Best with: {profile.pairing.split(' or ')[0]}</span>
          </div>

          {/* Ingredients & Nutrition */}
          <div className="mb-5 rounded-2xl bg-white/80 p-4 ring-1 ring-[#161c2c]/6">
            <div className="mb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#21156e]">
              Ingredients
            </div>
            <p className="mb-3 text-xs leading-relaxed text-[#1b2232]/70">
              {product.flavourId === 'mixed'
                ? 'Assorted Balaji packs containing potatoes, chickpea flour, puffed rice, edible vegetable oil, and signature spice blends.'
                : flavour.ingredients}
            </p>
            <div className="grid grid-cols-3 gap-2 border-t border-[#161c2c]/8 pt-3 text-center text-xs">
              <div>
                <div className="font-semibold text-[#1b2232]/50">Energy</div>
                <div className="font-black text-[#161c2c] tabular-nums">
                  {flavour.nutrition.energy}
                </div>
              </div>
              <div>
                <div className="font-semibold text-[#1b2232]/50">Protein</div>
                <div className="font-black text-[#161c2c] tabular-nums">
                  {flavour.nutrition.protein}
                </div>
              </div>
              <div>
                <div className="font-semibold text-[#1b2232]/50">Carbs</div>
                <div className="font-black text-[#161c2c] tabular-nums">
                  {flavour.nutrition.carbs}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-auto space-y-3">
            <div className="flex items-center gap-3">
              <div className="neu-pill flex h-12 items-center gap-3 px-4">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="bg-transparent border-0 p-1 cursor-pointer text-[#161c2c]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-5 text-center text-base font-black tabular-nums">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="bg-transparent border-0 p-1 cursor-pointer text-[#161c2c]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  onAddMultiple(product.id, qty);
                  setQty(1);
                  onClose();
                }}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#21156e] px-5 text-sm font-extrabold text-[#fff8ef] shadow-[0_12px_24px_rgba(33,21,110,0.25)] transition-transform hover:-translate-y-0.5 cursor-pointer border-0"
              >
                <ShoppingBag className="h-4 w-4" />
                Add · ₹{product.price * qty}
              </button>
            </div>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1fa855]/12 text-xs font-extrabold text-[#168542] transition-colors hover:bg-[#1fa855] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Instant order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
