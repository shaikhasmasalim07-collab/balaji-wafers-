import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
} from '../storeData';
import { TiltCard } from '../components/TiltCard';
import { useScrollReveal } from '../hooks/useMotion';

const FAQS = [
  {
    q: 'How do I place an order on WhatsApp?',
    a: 'Add your favourite wafers, namkeen, or combo boxes to the cart, open the cart drawer, enter optional delivery details, and tap "Order on WhatsApp". Your full itemised message opens pre-filled.',
  },
  {
    q: 'Is there a minimum order for free delivery?',
    a: 'Orders of ₹199 or more unlock free delivery automatically. Smaller orders have a flat ₹25 delivery fee.',
  },
  {
    q: 'Are all Balaji Wafers products vegetarian?',
    a: 'Yes — every single flavour on this site is 100% vegetarian, clearly marked with the green veg dot on each wrapper.',
  },
  {
    q: 'Do you take bulk or party combo orders?',
    a: 'Yes! Use the form on this page or message us directly on WhatsApp for college fests, birthdays, offices, and family gatherings.',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Order Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [sectionRef, sectionVisible] = useScrollReveal<HTMLDivElement>(0.1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const directWaFormUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Balaji Wafers!\nName: ${name || 'Customer'}\nPhone: ${phone || '-'}\nTopic: ${topic}\nMessage: ${message || 'I have a quick inquiry.'}`,
  )}`;

  return (
    <div
      ref={sectionRef}
      className={`mx-auto max-w-[1280px] px-5 pt-10 pb-12 md:px-8 reveal ${sectionVisible ? 'visible' : ''}`}
    >
      <div className="mb-10">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#21156e]">
          Get in Touch
        </p>
        <h1 className="mb-3 text-4xl font-black tracking-tight text-[#161c2c] md:text-5xl">
          Contact &amp; Bulk Orders
        </h1>
        <p className="max-w-xl text-[15px] text-[#1b2232]/68">
          Questions about flavours, party boxes, or local availability? Send us a message below
          or jump straight into WhatsApp.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Instagram,
            title: 'Instagram',
            info: INSTAGRAM_HANDLE,
            href: INSTAGRAM_URL,
            external: true,
            color: '#e1306c',
          },
          {
            icon: Phone,
            title: 'Phone',
            info: CONTACT_PHONE_DISPLAY,
            href: CONTACT_PHONE_TEL,
            external: false,
            color: '#008fd4',
          },
          {
            icon: Mail,
            title: 'Gmail',
            info: CONTACT_EMAIL,
            href: `mailto:${CONTACT_EMAIL}`,
            external: false,
            color: '#f26a00',
          },
          {
            icon: MessageCircle,
            title: 'WhatsApp',
            info: CONTACT_PHONE_DISPLAY,
            href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Balaji Wafers! I would like to place an order.')}`,
            external: true,
            color: '#1fa855',
          },
        ].map((card) => (
          <a
            key={card.title}
            href={card.href}
            target={card.external ? '_blank' : undefined}
            rel={card.external ? 'noopener noreferrer' : undefined}
            className="block no-underline"
          >
            <TiltCard maxTilt={5} className="neu-soft-box h-full rounded-[26px] p-6 transition-transform duration-200 hover:-translate-y-0.5">
              <div
                className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md"
                style={{ background: card.color }}
              >
                <card.icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-extrabold text-[#161c2c]">{card.title}</div>
              <div className="mt-1 break-all text-xs font-semibold text-[#1b2232]/72">{card.info}</div>
            </TiltCard>
          </a>
        ))}
      </div>

      {/* Form + FAQ */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form Card */}
        <div className="glass-card rounded-[32px] p-7 md:p-9 lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1fa855]/15 text-[#1fa855]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mb-2 text-2xl font-black text-[#161c2c]">Message ready!</h2>
              <p className="mb-6 max-w-md text-sm text-[#1b2232]/70">
                Thanks {name}! For the fastest reply on stock or bulk combo pricing, forward your
                inquiry directly on WhatsApp.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={directWaFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1fa855] px-6 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(31,168,85,0.28)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="neu-pill h-12 px-6 text-sm font-extrabold text-[#161c2c] cursor-pointer"
                >
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="mb-2 text-2xl font-black tracking-tight text-[#161c2c]">
                Send an inquiry
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#21156e]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Patel"
                    className="neu-input w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#21156e]">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="neu-input w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#21156e]">
                  Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Order Inquiry', 'Bulk / Party Box', 'Store Availability', 'Feedback'].map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all cursor-pointer border-0 ${
                          topic === item
                            ? 'bg-[#21156e] text-white shadow-md'
                            : 'bg-white/75 text-[#1b2232]/75 hover:bg-white'
                        }`}
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#21156e]">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which flavours or pack counts you need..."
                  className="neu-input w-full resize-none rounded-2xl px-4 py-3 text-sm outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#21156e] px-7 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(33,21,110,0.24)] transition-transform hover:-translate-y-0.5 cursor-pointer border-0"
                >
                  <Send className="h-4 w-4" />
                  Submit inquiry
                </button>
                <a
                  href={directWaFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1fa855] px-6 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(31,168,85,0.26)] transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="lg:col-span-5">
          <h2 className="mb-5 text-2xl font-black tracking-tight text-[#161c2c]">
            Quick answers
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q} className="neu-soft-box overflow-hidden rounded-[24px]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold text-[#161c2c] bg-transparent border-0 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#21156e] transition-transform duration-300 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-4 text-xs leading-relaxed text-[#1b2232]/72">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
