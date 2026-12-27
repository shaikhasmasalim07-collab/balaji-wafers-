import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PageRoute,
  WHATSAPP_NUMBER,
} from '../storeData';
import { BalajiCrestLogo } from './BalajiLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
}

export function Footer({ onNavigate, onOpenCart }: FooterProps) {
  return (
    <footer className="relative z-10 mt-20 border-t border-[#161c2c]/8 bg-white/55 px-6 py-12 backdrop-blur-lg md:px-10">
      <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="mb-4 cursor-pointer bg-transparent border-0 p-0"
            aria-label="Balaji Wafers home"
          >
            <BalajiCrestLogo className="h-14 w-auto" />
          </button>
          <p className="max-w-md text-sm leading-relaxed text-[#1b2232]/68">
            Crafted in Rajkot since 1974. Real potatoes, bold desi spices, generous packs, and an
            unmistakable loud crunch in every single bite.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#1b2232]/75">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#e1306c]"
            >
              <Instagram className="h-3.5 w-3.5" />
              {INSTAGRAM_HANDLE}
            </a>
            <a
              href={CONTACT_PHONE_TEL}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#008fd4]"
            >
              <Phone className="h-3.5 w-3.5" />
              {CONTACT_PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f26a00]"
            >
              <Mail className="h-3.5 w-3.5" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-[#21156e]">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm font-semibold text-[#1b2232]/75">
            {(['home', 'products', 'flavours', 'about', 'contact'] as PageRoute[]).map((r) => (
              <li key={r}>
                <button
                  type="button"
                  onClick={() => onNavigate(r)}
                  className="capitalize transition-colors hover:text-[#21156e] cursor-pointer bg-transparent border-0 p-0"
                >
                  {r}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-[#21156e]">
            Quick Order
          </h3>
          <p className="mb-4 text-sm text-[#1b2232]/68">
            Order variety combos or bulk packs directly via WhatsApp.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Balaji Wafers! I would like to know about combo packs.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_8px_18px_rgba(31,168,85,0.25)] transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Order
            </a>
            <button
              type="button"
              onClick={onOpenCart}
              className="neu-pill px-4 py-2.5 text-xs font-extrabold text-[#1b2232] cursor-pointer"
            >
              Open Cart
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1280px] flex-col items-center justify-between gap-2 border-t border-[#161c2c]/8 pt-6 text-xs font-medium text-[#1b2232]/52 sm:flex-row">
        <span>© {new Date().getFullYear()} Balaji Wafers Showcase · 100% Vegetarian</span>
        <span>Rajkot, Gujarat · India</span>
      </div>
    </footer>
  );
}
