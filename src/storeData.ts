import { BALAJI_FLAVOURS } from './balajiData';

export type PageRoute = 'home' | 'products' | 'flavours' | 'about' | 'contact';

export type ProductCategory = 'all' | 'wafers' | 'snacks' | 'namkeen' | 'combos';

export interface ProductItem {
  id: string;
  name: string;
  shortTag: string;
  category: Exclude<ProductCategory, 'all'>;
  flavourId: 'crunchex' | 'crunchem' | 'wheelos' | 'murmura' | 'gathiya' | 'mixed';
  weight: string;
  price: number;
  compareAt?: number;
  badge?: string;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  crunchLevel: 1 | 2 | 3 | 4 | 5;
  description: string;
  /** Primary packet URL (or array of packet URLs for combo fan display) */
  packetUrls: string[];
  accentColor: string;
  bgTint: string;
}

export interface CartEntry {
  productId: string;
  qty: number;
}

export const WHATSAPP_NUMBER = '919112407865';
export const CONTACT_PHONE_DISPLAY = '+91 91124 07865';
export const CONTACT_PHONE_TEL = 'tel:+919112407865';
export const CONTACT_EMAIL = 'salmanailearning@gmail.com';
export const INSTAGRAM_HANDLE = '@shaikh_salman_2012';
export const INSTAGRAM_URL = 'https://instagram.com/shaikh_salman_2012';
export const FREE_DELIVERY_THRESHOLD = 199;

export const FLAVOUR_TASTE_PROFILES: Record<
  'crunchex' | 'crunchem' | 'wheelos' | 'murmura' | 'gathiya',
  { spice: number; crunch: number; tang: number; pairing: string; tagline: string }
> = {
  crunchex: {
    spice: 88,
    crunch: 95,
    tang: 64,
    pairing: 'Iced masala chaas or chilled cola',
    tagline: 'Fiery red chilli tadka meets ultra-crisp wavy cut potatoes.',
  },
  crunchem: {
    spice: 14,
    crunch: 96,
    tang: 28,
    pairing: 'Afternoon chai or classic sandwich',
    tagline: 'Thick ridged potato wafers kissed with pure iodised sea salt.',
  },
  wheelos: {
    spice: 58,
    crunch: 86,
    tang: 82,
    pairing: 'Tangy mango drink or school tiffin',
    tagline: 'Playful 6-spoke crunchy wheels dusted with chatpata masala.',
  },
  murmura: {
    spice: 72,
    crunch: 82,
    tang: 68,
    pairing: 'Chopped onion, tomato & a squeeze of lime',
    tagline: 'Light puffed rice, golden besan sev and crunchy spiced peanuts.',
  },
  gathiya: {
    spice: 36,
    crunch: 88,
    tang: 42,
    pairing: 'Hot cutting chai and fried green chillies',
    tagline: 'Authentic Gujarati flaky besan ribbons with ajwain & black pepper.',
  },
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'crunchex-35',
    name: 'Crunchex Chilli Tadka',
    shortTag: 'Wavy Potato Wafers',
    category: 'wafers',
    flavourId: 'crunchex',
    weight: '35 g',
    price: 20,
    badge: 'Bestseller',
    spiceLevel: 4,
    crunchLevel: 5,
    description:
      'Crispy golden wavy potato wafers tossed in fiery chilli tadka masala for a loud, bold crunch.',
    packetUrls: [BALAJI_FLAVOURS[0].packetUrl],
    accentColor: '#008fd4',
    bgTint: 'rgba(104, 220, 255, 0.22)',
  },
  {
    id: 'crunchem-35',
    name: 'Crunchem Simply Salted',
    shortTag: 'Ridged Potato Wafers',
    category: 'wafers',
    flavourId: 'crunchem',
    weight: '35 g',
    price: 20,
    badge: 'Classic',
    spiceLevel: 1,
    crunchLevel: 5,
    description:
      'Golden crinkle-cut potato wafers dusted with pure sea salt. Light, crisp, and endlessly snackable.',
    packetUrls: [BALAJI_FLAVOURS[1].packetUrl],
    accentColor: '#f26a00',
    bgTint: 'rgba(255, 208, 107, 0.24)',
  },
  {
    id: 'wheelos-40',
    name: 'Wheelos Masala',
    shortTag: 'Spoked Crunch Wheels',
    category: 'snacks',
    flavourId: 'wheelos',
    weight: '40 g',
    price: 20,
    badge: 'Fan Favourite',
    spiceLevel: 3,
    crunchLevel: 4,
    description:
      'Light golden wheel-shaped crispy snacks coated in tangy, zesty chatpata masala.',
    packetUrls: [BALAJI_FLAVOURS[2].packetUrl],
    accentColor: '#2d9e10',
    bgTint: 'rgba(197, 247, 92, 0.24)',
  },
  {
    id: 'murmura-45',
    name: 'Masala Sev Murmura',
    shortTag: 'Spicy Puffed Rice Mix',
    category: 'namkeen',
    flavourId: 'murmura',
    weight: '45 g',
    price: 20,
    spiceLevel: 4,
    crunchLevel: 4,
    description:
      'Spiced puffed rice blended with crispy golden besan sev and crunchy roasted peanuts.',
    packetUrls: [BALAJI_FLAVOURS[3].packetUrl],
    accentColor: '#6a1b9a',
    bgTint: 'rgba(255, 236, 112, 0.26)',
  },
  {
    id: 'gathiya-50',
    name: 'Papdi Gathiya',
    shortTag: 'Gujarati Besan Snack',
    category: 'namkeen',
    flavourId: 'gathiya',
    weight: '50 g',
    price: 20,
    spiceLevel: 2,
    crunchLevel: 4,
    description:
      'Flaky pale-gold gram-flour papdi ribbons seasoned with aromatic ajwain and crushed black pepper.',
    packetUrls: [BALAJI_FLAVOURS[4].packetUrl],
    accentColor: '#2f6ea8',
    bgTint: 'rgba(216, 236, 255, 0.34)',
  },
  {
    id: 'crunchex-135',
    name: 'Crunchex Chilli Tadka XL',
    shortTag: 'Family Sharing Pack',
    category: 'wafers',
    flavourId: 'crunchex',
    weight: '135 g',
    price: 55,
    compareAt: 65,
    badge: 'Value Size',
    spiceLevel: 4,
    crunchLevel: 5,
    description:
      'Bigger bag of fiery wavy chilli tadka wafers made for road trips, matches, and late-night cravings.',
    packetUrls: [BALAJI_FLAVOURS[0].packetUrl],
    accentColor: '#e52329',
    bgTint: 'rgba(104, 220, 255, 0.2)',
  },
  {
    id: 'crunchem-135',
    name: 'Crunchem Simply Salted XL',
    shortTag: 'Party Sharing Pack',
    category: 'wafers',
    flavourId: 'crunchem',
    weight: '135 g',
    price: 55,
    compareAt: 65,
    spiceLevel: 1,
    crunchLevel: 5,
    description:
      'Generous sharing pack of thick salted ridged potato wafers with unbeatable golden crispness.',
    packetUrls: [BALAJI_FLAVOURS[1].packetUrl],
    accentColor: '#f26a00',
    bgTint: 'rgba(255, 208, 107, 0.22)',
  },
  {
    id: 'combo-all5',
    name: 'All-5 Balaji Variety Pack',
    shortTag: '1 of Each Flavour',
    category: 'combos',
    flavourId: 'mixed',
    weight: '5 × Packs',
    price: 95,
    compareAt: 100,
    badge: 'Popular Combo',
    spiceLevel: 3,
    crunchLevel: 5,
    description:
      'Try every iconic pack together: Crunchex, Crunchem, Wheelos, Sev Murmura, and Papdi Gathiya.',
    packetUrls: [
      BALAJI_FLAVOURS[0].packetUrl,
      BALAJI_FLAVOURS[1].packetUrl,
      BALAJI_FLAVOURS[2].packetUrl,
    ],
    accentColor: '#21156e',
    bgTint: 'rgba(33, 21, 110, 0.08)',
  },
  {
    id: 'combo-movie',
    name: 'Movie Night Crunch Box',
    shortTag: '10 Mixed Packs',
    category: 'combos',
    flavourId: 'mixed',
    weight: '10 × Packs',
    price: 180,
    compareAt: 200,
    badge: 'Save ₹20',
    spiceLevel: 3,
    crunchLevel: 5,
    description:
      'Two packs of every Balaji hero flavour bundled cleanly for movie marathons and hostel stashes.',
    packetUrls: [
      BALAJI_FLAVOURS[2].packetUrl,
      BALAJI_FLAVOURS[3].packetUrl,
      BALAJI_FLAVOURS[0].packetUrl,
    ],
    accentColor: '#d71920',
    bgTint: 'rgba(215, 25, 32, 0.08)',
  },
  {
    id: 'combo-chai',
    name: 'Tea-Time Namkeen Duo',
    shortTag: 'Murmura + Gathiya',
    category: 'combos',
    flavourId: 'gathiya',
    weight: '95 g Combo',
    price: 38,
    compareAt: 40,
    spiceLevel: 2,
    crunchLevel: 4,
    description:
      'The classic evening chai pairing — flaky ajwain Papdi Gathiya plus spicy Masala Sev Murmura.',
    packetUrls: [BALAJI_FLAVOURS[3].packetUrl, BALAJI_FLAVOURS[4].packetUrl],
    accentColor: '#5c1882',
    bgTint: 'rgba(216, 236, 255, 0.28)',
  },
];

export const FLAVOUR_ID_TO_PRODUCT_ID: Record<string, string> = {
  crunchex: 'crunchex-35',
  crunchem: 'crunchem-35',
  wheelos: 'wheelos-40',
  murmura: 'murmura-45',
  gathiya: 'gathiya-50',
};

export function getProductById(id: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function buildWhatsAppMessage(
  entries: CartEntry[],
  customer?: { name?: string; phone?: string; address?: string; note?: string },
): string {
  const lines: string[] = ['Hello Balaji Wafers! I would like to place an order:', ''];
  let subtotal = 0;

  entries.forEach((entry) => {
    const product = getProductById(entry.productId);
    if (!product) return;
    const lineTotal = product.price * entry.qty;
    subtotal += lineTotal;
    lines.push(`• ${product.name} (${product.weight}) × ${entry.qty} = ₹${lineTotal}`);
  });

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 25;
  lines.push('');
  lines.push(`Subtotal: ₹${subtotal}`);
  lines.push(`Delivery: ${delivery === 0 ? 'FREE' : `₹${delivery}`}`);
  lines.push(`Total Payable: ₹${subtotal + delivery}`);

  if (customer?.name || customer?.phone || customer?.address || customer?.note) {
    lines.push('');
    lines.push('Customer Details:');
    if (customer.name) lines.push(`Name: ${customer.name}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.address) lines.push(`Address: ${customer.address}`);
    if (customer.note) lines.push(`Note: ${customer.note}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  entries: CartEntry[],
  customer?: { name?: string; phone?: string; address?: string; note?: string },
): string {
  const text = buildWhatsAppMessage(entries, customer);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
