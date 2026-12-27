import { useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppOrderUrl,
  CartEntry,
  FREE_DELIVERY_THRESHOLD,
  getProductById,
} from '../storeData';

interface CartDrawerProps {
  open: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  entries,
  onClose,
  onAdd,
  onDecrement,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const subtotal = useMemo(
    () =>
      entries.reduce((sum, e) => {
        const p = getProductById(e.productId);
        return sum + (p ? p.price * e.qty : 0);
      }, 0),
    [entries],
  );

  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 25;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const waUrl = useMemo(
    () => buildWhatsAppOrderUrl(entries, { name, phone, address, note }),
    [address, entries, name, note, phone],
  );

  const handleCopy = async () => {
    const text = buildWhatsAppMessage(entries, { name, phone, address, note });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#101624]/45 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and WhatsApp order"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-slide flex h-full w-full max-w-[440px] flex-col bg-[#f9f6f0]/95 shadow-[-24px_0_60px_rgba(16,22,36,0.22)] backdrop-blur-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#161c2c]/10 px-6 py-5">
          <div>
            <h2 className="text-xl font-black tracking-tight text-[#21156e]">Your Snack Cart</h2>
            <p className="text-xs font-medium text-[#1b2232]/60">
              Instant ordering via WhatsApp
            </p>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={onClose}
            className="neu-icon-btn flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Meter */}
        {entries.length > 0 && (
          <div className="border-b border-[#161c2c]/8 bg-white/60 px-6 py-3.5">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#1b2232]">
              <span>
                {remainingForFree === 0
                  ? 'Free delivery unlocked'
                  : `Add ₹${remainingForFree} more for free delivery`}
              </span>
              <span className="tabular-nums text-[#21156e]">{Math.round(progressPct)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#21156e]/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#21156e] to-[#009b3a] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="neu-soft-box mb-5 flex h-20 w-20 items-center justify-center rounded-full">
                <MessageCircle className="h-8 w-8 text-[#21156e]/55" />
              </div>
              <h3 className="mb-1.5 text-lg font-extrabold text-[#161c2c]">Your cart is empty</h3>
              <p className="max-w-[260px] text-sm text-[#1b2232]/60">
                Add Crunchex, Crunchem, Wheelos, Sev Murmura, or variety combos to order directly on WhatsApp.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((entry) => {
                const product = getProductById(entry.productId);
                if (!product) return null;
                return (
                  <div
                    key={entry.productId}
                    className="flex items-center gap-3.5 rounded-[22px] bg-white/80 p-3 shadow-[0_6px_16px_rgba(16,22,36,0.06)] ring-1 ring-white"
                  >
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl p-1.5"
                      style={{ background: product.bgTint }}
                    >
                      <img
                        src={product.packetUrls[0]}
                        alt={product.name}
                        className="h-full w-full object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.18)]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-extrabold text-[#161c2c]">
                        {product.name}
                      </div>
                      <div className="text-xs font-medium text-[#1b2232]/58 tabular-nums">
                        {product.weight} · ₹{product.price} each
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full bg-[#f1ede5] p-0.5">
                          <button
                            type="button"
                            aria-label={`Decrease ${product.name}`}
                            onClick={() => onDecrement(product.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#161c2c] shadow-sm cursor-pointer border-0"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-black tabular-nums">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${product.name}`}
                            onClick={() => onAdd(product.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#161c2c] shadow-sm cursor-pointer border-0"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-[#21156e] tabular-nums">
                            ₹{product.price * entry.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => onRemove(product.id)}
                            className="text-[#1b2232]/40 hover:text-[#d71920] cursor-pointer bg-transparent border-0 p-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Optional Customer Details for WhatsApp */}
              <div className="mt-6 rounded-[24px] bg-white/75 p-4 ring-1 ring-[#161c2c]/6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#21156e]">
                    Delivery Details (Optional)
                  </span>
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs font-semibold text-[#1b2232]/50 hover:text-[#d71920] cursor-pointer bg-transparent border-0 p-0"
                  >
                    Clear cart
                  </button>
                </div>
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="neu-input w-full rounded-2xl px-4 py-2.5 text-sm outline-none"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp number"
                    className="neu-input w-full rounded-2xl px-4 py-2.5 text-sm outline-none"
                  />
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Delivery address & landmark"
                    className="neu-input w-full resize-none rounded-2xl px-4 py-2.5 text-sm outline-none"
                  />
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Extra note (e.g. send chilled / gift pack)"
                    className="neu-input w-full rounded-2xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {entries.length > 0 && (
          <div className="border-t border-[#161c2c]/10 bg-white/85 px-6 py-5 backdrop-blur-lg">
            <div className="mb-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1b2232]/70">
                <span>Subtotal</span>
                <span className="font-bold tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#1b2232]/70">
                <span>Delivery</span>
                <span className="font-bold tabular-nums text-[#009b3a]">
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-black text-[#161c2c]">
                <span>Total Payable</span>
                <span className="text-[#21156e] tabular-nums">₹{total}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1fa855] px-5 text-[15px] font-extrabold text-white shadow-[0_12px_24px_rgba(31,168,85,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#199349] active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp · ₹{total}
              </a>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#f1ede5] text-xs font-bold text-[#1b2232] transition-colors hover:bg-[#e7e1d5] cursor-pointer border-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#009b3a]" />
                    Order message copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy order summary
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
