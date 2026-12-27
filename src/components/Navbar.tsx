import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { PageRoute } from '../storeData';
import { BalajiCrestLogo } from './BalajiLogo';

interface NavbarProps {
  route: PageRoute;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
  sticky?: boolean;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'flavours', label: 'Flavours' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  route,
  cartCount,
  searchQuery,
  onSearchChange,
  onNavigate,
  onOpenCart,
  sticky = true,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (route !== 'products') {
      onNavigate('products');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className={`${sticky ? 'fixed top-0 left-0 right-0' : 'relative'} z-40 w-full px-4 pt-4 md:px-8`}>
      <div className="glass-nav mx-auto flex max-w-[1280px] items-center justify-between gap-4 rounded-full px-5 py-2.5 md:px-7">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap cursor-pointer bg-transparent border-0 p-0"
          aria-label="Balaji Wafers home"
        >
          <BalajiCrestLogo className="h-10 w-auto md:h-11" />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Site navigation">
          {NAV_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-[14.5px] font-bold transition-all duration-200 cursor-pointer border-0 ${
                  active
                    ? 'bg-[#21156e] text-[#fff8ef] shadow-[0_8px_18px_rgba(33,21,110,0.22)]'
                    : 'bg-transparent text-[#1b2232] hover:bg-white/70 hover:text-[#21156e]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Search + Cart + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} className="hidden items-center gap-1.5 sm:flex">
              <div className="flex items-center rounded-full bg-white/85 px-3.5 py-1.5 shadow-[inset_2px_2px_6px_rgba(18,22,36,0.08)] ring-1 ring-[#21156e]/10">
                <Search className="h-4 w-4 text-[#21156e]/70" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search chips..."
                  autoFocus
                  className="ml-2 w-36 bg-transparent text-sm font-medium text-[#1b2232] outline-none placeholder:text-[#1b2232]/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => onSearchChange('')}
                    className="ml-1 text-[#1b2232]/50 hover:text-[#1b2232] cursor-pointer bg-transparent border-0 p-0"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="neu-icon-btn h-9 w-9 rounded-full flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              className="neu-icon-btn hidden h-10 w-10 items-center justify-center rounded-full sm:flex cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            data-nav-cart="true"
            onClick={onOpenCart}
            aria-label={`Open cart, ${cartCount} items`}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#21156e] px-4 py-2 text-sm font-extrabold text-[#fff8ef] shadow-[0_10px_22px_rgba(33,21,110,0.26)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] cursor-pointer border-0"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ffe600] px-1.5 text-[12px] font-black text-[#21156e] tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="neu-icon-btn flex h-10 w-10 items-center justify-center rounded-full md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="glass-card mx-auto mt-3 max-w-[1280px] rounded-[28px] p-4 md:hidden">
          <form onSubmit={handleSearchSubmit} className="mb-3 flex items-center rounded-full bg-white/85 px-4 py-2.5 ring-1 ring-[#21156e]/10">
            <Search className="h-4 w-4 text-[#21156e]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Balaji snacks..."
              className="ml-2.5 w-full bg-transparent text-sm font-medium text-[#1b2232] outline-none placeholder:text-[#1b2232]/45"
            />
          </form>
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-2xl px-4 py-3 text-left text-sm font-bold transition-all cursor-pointer border-0 ${
                    active
                      ? 'bg-[#21156e] text-[#fff8ef]'
                      : 'bg-white/60 text-[#1b2232] hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
