import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { BALAJI_FLAVOURS } from './balajiData';
import { loadAllBalajiFlavours, PreparedBalajiFlavour } from './balajiAssets';
import {
  CartEntry,
  FLAVOUR_ID_TO_PRODUCT_ID,
  getProductById,
  PageRoute,
  ProductItem,
} from './storeData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { FlavoursPage } from './pages/FlavoursPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'balaji_cart_v1';

function readInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'products' || hash === 'flavours' || hash === 'about' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

function readInitialCart(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is CartEntry =>
        Boolean(x) &&
        typeof (x as CartEntry).productId === 'string' &&
        typeof (x as CartEntry).qty === 'number' &&
        (x as CartEntry).qty > 0,
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(readInitialRoute);
  const [cart, setCart] = useState<CartEntry[]>(readInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [activeHeroFlavourIdx, setActiveHeroFlavourIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Preload & slice all 5 transparent Balaji snack sheets once for the whole app
  const [flavourArts, setFlavourArts] = useState<(PreparedBalajiFlavour | null)[]>(() =>
    BALAJI_FLAVOURS.map(() => null),
  );
  const flavourPromisesRef = useRef<(Promise<PreparedBalajiFlavour> | null)[] | null>(null);
  if (flavourPromisesRef.current === null && typeof window !== 'undefined') {
    flavourPromisesRef.current = loadAllBalajiFlavours();
  }
  const flavourPromises = flavourPromisesRef.current ?? BALAJI_FLAVOURS.map(() => null);

  useEffect(() => {
    let cancelled = false;
    flavourPromises.forEach((promise, idx) => {
      if (!promise) return;
      promise
        .then((art) => {
          if (cancelled) return;
          setFlavourArts((prev) => {
            if (prev[idx]) return prev;
            const next = [...prev];
            next[idx] = art;
            return next;
          });
        })
        .catch(() => {
          // Gracefully leave slot null
        });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  // Sync browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const addToCart = useCallback(
    (productId: string, qty = 1) => {
      const product = getProductById(productId);
      setCart((prev) => {
        const existing = prev.find((e) => e.productId === productId);
        if (existing) {
          return prev.map((e) =>
            e.productId === productId ? { ...e, qty: Math.min(99, e.qty + qty) } : e,
          );
        }
        return [...prev, { productId, qty }];
      });
      if (product) {
        showToast(`Added ${qty > 1 ? `${qty}× ` : ''}${product.name}`);
      }
    },
    [showToast],
  );

  const addFlavourToCart = useCallback(
    (flavourIndex: number, qty: number) => {
      const flavour = BALAJI_FLAVOURS[flavourIndex];
      const productId = FLAVOUR_ID_TO_PRODUCT_ID[flavour.id];
      if (productId) {
        addToCart(productId, qty);
      }
    },
    [addToCart],
  );

  const decrementCart = useCallback((productId: string) => {
    setCart((prev) =>
      prev
        .map((e) => (e.productId === productId ? { ...e, qty: e.qty - 1 } : e))
        .filter((e) => e.qty > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((e) => e.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const getCartQty = useCallback(
    (productId: string) => cart.find((e) => e.productId === productId)?.qty ?? 0,
    [cart],
  );

  const totalCartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.qty, 0),
    [cart],
  );

  const openHeroIngredients = useCallback((flavourIndex: number) => {
    const flavour = BALAJI_FLAVOURS[flavourIndex];
    const product = getProductById(FLAVOUR_ID_TO_PRODUCT_ID[flavour.id]);
    if (product) setSelectedProduct(product);
  }, []);

  const ambientFlavour = BALAJI_FLAVOURS[activeHeroFlavourIdx] ?? BALAJI_FLAVOURS[0];

  return (
    <div className="relative min-h-screen bg-[#f7f4ee]">
      {/* Subtle ambient background glows on sub-pages */}
      {route !== 'home' && (
        <>
          <div
            className="pointer-events-none fixed -left-40 -top-40 z-0 h-[420px] w-[420px] rounded-full opacity-30 blur-[90px] transition-colors duration-700"
            style={{ background: ambientFlavour.c1 }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none fixed -bottom-40 -right-40 z-0 h-[460px] w-[460px] rounded-full opacity-20 blur-[110px] transition-colors duration-700"
            style={{ background: ambientFlavour.c2 }}
            aria-hidden="true"
          />
        </>
      )}

      {/* Always-visible fixed glassmorphic navigation panel at the top */}
      <Navbar
        route={route}
        cartCount={totalCartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
        sticky
      />

      {/* Page Transition Container */}
      <div
        key={route}
        className={`page-enter relative z-10 ${route !== 'home' ? 'pt-20 md:pt-24' : ''}`}
      >
        {route === 'home' && (
          <HomePage
            flavourArts={flavourArts}
            flavourPromises={flavourPromises}
            cartCount={totalCartCount}
            getCartQty={getCartQty}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onAddToCart={addToCart}
            onDecrementCart={decrementCart}
            onAddFlavourToCart={addFlavourToCart}
            onOpenCart={() => setCartOpen(true)}
            onNavigate={navigate}
            onSelectProduct={setSelectedProduct}
            onOpenIngredients={openHeroIngredients}
            onActiveFlavourChange={setActiveHeroFlavourIdx}
          />
        )}

        {route === 'products' && (
          <ProductsPage
            flavourArts={flavourArts}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            getCartQty={getCartQty}
            onAddToCart={addToCart}
            onDecrementCart={decrementCart}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {route === 'flavours' && (
          <FlavoursPage
            flavourArts={flavourArts}
            initialIndex={activeHeroFlavourIdx}
            onAddToCart={addToCart}
          />
        )}

        {route === 'about' && (
          <AboutPage flavourArts={flavourArts} onNavigate={navigate} />
        )}

        {route === 'contact' && <ContactPage />}
      </div>

      <Footer onNavigate={navigate} onOpenCart={() => setCartOpen(true)} />

      {/* Shared Cart Drawer with WhatsApp Ordering */}
      <CartDrawer
        open={cartOpen}
        entries={cart}
        onClose={() => setCartOpen(false)}
        onAdd={(id) => addToCart(id, 1)}
        onDecrement={decrementCart}
        onRemove={removeFromCart}
        onClear={clearCart}
      />

      {/* Shared Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddMultiple={(id, qty) => addToCart(id, qty)}
      />

      {/* Subtle Add-to-Cart Toast */}
      {toast && (
        <div
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#161c2c] px-5 py-3 text-xs font-extrabold text-[#fff8ef] shadow-[0_16px_36px_rgba(16,22,36,0.3)] modal-pop"
          role="status"
          aria-live="polite"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1fa855] text-white">
            <Check className="h-3 w-3" />
          </span>
          <span className="whitespace-nowrap">{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-black text-[#ffe600] hover:bg-white/25 cursor-pointer border-0"
          >
            <ShoppingBag className="h-3 w-3" />
            View
          </button>
        </div>
      )}
    </div>
  );
}
