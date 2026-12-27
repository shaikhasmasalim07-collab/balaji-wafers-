import { Award, Factory, Heart, Leaf } from 'lucide-react';
import { PreparedBalajiFlavour } from '../balajiAssets';
import { BALAJI_FLAVOURS } from '../balajiData';
import { PageRoute } from '../storeData';
import { SnackCanvas } from '../components/SnackCanvas';
import { TiltCard } from '../components/TiltCard';
import { useParallaxOffset, useScrollReveal } from '../hooks/useMotion';

interface AboutPageProps {
  flavourArts: (PreparedBalajiFlavour | null)[];
  onNavigate: (route: PageRoute) => void;
}

const MILESTONES = [
  {
    year: '1974',
    title: 'A small canteen in Rajkot',
    body: 'It began with fresh homemade potato wafers served at a cinema canteen — golden, crispy, and sold out before intermission.',
  },
  {
    year: '1989',
    title: 'First dedicated wafer line',
    body: 'Demand turned a family passion into a streamlined kitchen focused on uniform thickness, fresh frying oil, and real spices.',
  },
  {
    year: '2005',
    title: 'Namkeen & iconic packs',
    body: 'From Wheelos and Masala Sev Murmura to Gujarati Papdi Gathiya, Balaji expanded into every tea-time favourite.',
  },
  {
    year: 'Today',
    title: 'Loved across every pocket',
    body: 'Generous packs at honest prices — sealed with nitrogen flush so every wrapper tears open to the same unmistakable crunch.',
  },
];

export function AboutPage({ flavourArts, onNavigate }: AboutPageProps) {
  const [storyRef, storyVisible] = useScrollReveal<HTMLElement>(0.12);
  const [timelineRef, timelineVisible] = useScrollReveal<HTMLElement>(0.1);
  const parallax = useParallaxOffset(0.05);

  return (
    <div className="relative mx-auto max-w-[1280px] px-5 pt-10 pb-12 md:px-8 overflow-x-clip">
      {/* Subtle floating chips */}
      <div
        className="pointer-events-none absolute right-[-24px] top-16 z-0 h-40 w-40 opacity-25 md:opacity-45"
        style={{ transform: `translate3d(0, ${-parallax}px, 0) rotate(12deg)` }}
      >
        <SnackCanvas art={flavourArts[1]} cell={2} className="float-slow h-full w-full" />
      </div>

      {/* Hero Story Card */}
      <section
        ref={storyRef}
        className={`relative z-10 mb-14 grid items-center gap-10 rounded-[36px] glass-card p-8 md:p-12 lg:grid-cols-12 reveal ${storyVisible ? 'visible' : ''}`}
      >
        <div className="lg:col-span-7">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#21156e]">
            Our Heritage
          </p>
          <h1 className="mb-4 text-4xl font-black tracking-tight text-[#161c2c] md:text-5xl">
            Honest ingredients. Generous packs. Loud crunch.
          </h1>
          <p className="mb-4 text-[15.5px] leading-relaxed text-[#1b2232]/72">
            Balaji Wafers grew out of a simple belief in Rajkot: great snacks shouldn&apos;t hide
            behind air-filled bags or timid seasoning. Every batch starts with farm-fresh
            potatoes, roasted spices, and time-tested Gujarati namkeen recipes.
          </p>
          <p className="mb-7 text-[15.5px] leading-relaxed text-[#1b2232]/72">
            Whether it&apos;s fiery Crunchex Chilli Tadka on a long drive, classic Simply Salted
            with evening tea, or a bowl of Papdi Gathiya shared with friends, our promise stays
            unchanged — 100% vegetarian, cooked fresh, packed generously.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="rounded-full bg-[#21156e] px-6 py-3 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(33,21,110,0.24)] transition-transform hover:-translate-y-0.5 cursor-pointer border-0"
            >
              Shop the lineup
            </button>
            <button
              type="button"
              onClick={() => onNavigate('flavours')}
              className="neu-pill px-6 py-3 text-sm font-extrabold text-[#161c2c] cursor-pointer"
            >
              Explore flavour lab
            </button>
          </div>
        </div>

        {/* Visual packet fan */}
        <div className="relative flex min-h-[280px] items-center justify-center lg:col-span-5">
          {BALAJI_FLAVOURS.slice(0, 3).map((f, idx) => {
            const offset = idx - 1;
            return (
              <img
                key={f.id}
                src={f.packetUrl}
                alt={f.name}
                className="float-slow absolute h-52 w-auto object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.24)] md:h-60"
                style={{
                  transform: `translateX(${offset * 68}px) rotate(${offset * 12}deg)`,
                  zIndex: idx === 1 ? 3 : 1,
                  animationDelay: `${idx * 0.6}s`,
                }}
              />
            );
          })}
        </div>
      </section>

      {/* Numbers Strip */}
      <div className="relative z-10 mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['1974', 'Founded in Rajkot'],
          ['5', 'Hero snack flavours'],
          ['100%', 'Vegetarian recipes'],
          ['₹20', 'Classic everyday pack'],
        ].map(([stat, label]) => (
          <TiltCard key={label} maxTilt={5} className="neu-soft-box rounded-[26px] p-6 text-center">
            <div className="text-4xl font-black tracking-tight text-[#21156e] tabular-nums">
              {stat}
            </div>
            <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#1b2232]/60">
              {label}
            </div>
          </TiltCard>
        ))}
      </div>

      {/* Quality Pillars */}
      <div className="relative z-10 mb-14 grid gap-5 md:grid-cols-4">
        {[
          { icon: Leaf, title: 'Farm Potatoes', desc: 'Hand-graded low-sugar potatoes for crisp golden frying.' },
          { icon: Award, title: 'Bold Masala', desc: 'Balanced blends of chilli, cumin, ajwain & pure sea salt.' },
          { icon: Factory, title: 'Clean Packing', desc: 'Automated nitrogen-flush foil sealing locks in snap.' },
          { icon: Heart, title: 'Value First', desc: 'Packed fuller so every friend gets a proper handful.' },
        ].map((item) => (
          <div key={item.title} className="glass-card rounded-[26px] p-6">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#21156e]/10 text-[#21156e]">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-1.5 text-base font-extrabold text-[#161c2c]">{item.title}</h3>
            <p className="text-xs leading-relaxed text-[#1b2232]/68">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <section
        ref={timelineRef}
        className={`relative z-10 reveal ${timelineVisible ? 'visible' : ''}`}
      >
        <h2 className="mb-6 text-2xl font-black tracking-tight text-[#161c2c] md:text-3xl">
          Our journey
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((m) => (
            <div key={m.year} className="neu-soft-box rounded-[26px] p-6">
              <div className="mb-2 text-2xl font-black text-[#f26a00] tabular-nums">{m.year}</div>
              <h3 className="mb-2 text-base font-extrabold text-[#161c2c]">{m.title}</h3>
              <p className="text-xs leading-relaxed text-[#1b2232]/68">{m.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
