// ============================================================
// BIGG BOSS MENSWEAR — Global Constants & Data
// ============================================================

export const COLORS = {
  charcoal: '#1C1C1E',
  silver: '#C0C0C0',
  gold: '#E2A93B',
  white: '#FFFFFF',
  offWhite: '#F5F5F5',
  lightGray: '#E5E5E5',
} as const;

export const NAV_LINKS = [
  { label: 'Home', key: 'home', href: '/' },
  { label: 'Shirts', key: 'shirts', href: '/category/shirts' },
  { label: 'Pants', key: 'pants', href: '/category/pants' },
  { label: 'T-Shirts', key: 'tshirts', href: '/category/tshirts' },
  { label: 'Jackets', key: 'jackets', href: '/category/jackets' },
  { label: 'Kurta', key: 'kurta', href: '/category/kurta' },
  { label: 'Branches', key: 'branches', href: '/branches' },
] as const;

export interface FolderItem {
  id: string;
  label: string;
  category: 'shirts' | 'pants';
  image: string;
  tagline: string;
}

export function normalizeFolderSlug(value?: string): string {
  if (!value) return '';
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const SHIRT_FOLDERS: FolderItem[] = [
  {
    id: 'plain-shirts',
    label: 'Plain Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?w=600&q=80',
    tagline: 'Crisp solids & Oxford essentials',
  },
  {
    id: 'checked-shirts',
    label: 'Checked Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1608391957733-08caeb461b57?w=600&q=80',
    tagline: 'Casual checks & brushed twill',
  },
  {
    id: 'striped-shirts',
    label: 'Striped Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    tagline: 'Vertical tailored & formal stripes',
  },
  {
    id: 'printed-tie-dye-shirts',
    label: 'Printed / Tie-Dye Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1653839280015-8ea9c7a775d8?w=600&q=80',
    tagline: 'Statement camp-collar & printed edits',
  },
];

export const PANT_FOLDERS: FolderItem[] = [
  {
    id: 'normal-pants',
    label: 'Normal Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    tagline: 'Everyday formal & semi-formal fits',
  },
  {
    id: 'cotton-pants',
    label: 'Cotton Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    tagline: 'Breathable chinos & linen-cotton',
  },
  {
    id: 'lycra-pants',
    label: 'Lycra Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1554756506-08527a40bcde?w=600&q=80',
    tagline: '4-way stretch comfort track trousers',
  },
  {
    id: 'baggy-pants',
    label: 'Baggy Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80',
    tagline: 'Relaxed streetwear & wide fits',
  },
  {
    id: 'jeans',
    label: 'Jeans',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    tagline: 'Washed slim & straight denim',
  },
];

export const CATEGORY_SUBCATEGORIES: Record<string, { id: string; label: string }[]> = {
  shirts: SHIRT_FOLDERS.map((f) => ({ id: f.id, label: f.label })),
  pants: PANT_FOLDERS.map((f) => ({ id: f.id, label: f.label })),
  tshirts: [
    { id: 'oversized-tees', label: 'Oversized Tees' },
    { id: 'polo-tees', label: 'Polo Tees' },
    { id: 'crewneck-tees', label: 'Crewneck Tees' },
  ],
  jackets: [
    { id: 'bomber-jackets', label: 'Bomber Jackets' },
    { id: 'denim-jackets', label: 'Denim Jackets' },
    { id: 'utility-jackets', label: 'Utility Jackets' },
    { id: 'windbreakers', label: 'Windbreakers' },
  ],
  kurta: [
    { id: 'cotton-kurtas', label: 'Cotton Kurtas' },
    { id: 'festive-kurtas', label: 'Festive Kurtas' },
    { id: 'casual-kurtas', label: 'Casual Kurtas' },
  ],
};

export const FOLDER_LABELS: Record<string, string> = Object.values(CATEGORY_SUBCATEGORIES)
  .flat()
  .reduce<Record<string, string>>((acc, item) => {
    acc[item.id] = item.label;
    return acc;
  }, {});

export function getFolderLabel(slugOrLabel?: string): string {
  if (!slugOrLabel) return '';
  const slug = normalizeFolderSlug(slugOrLabel);
  return FOLDER_LABELS[slug] ?? slugOrLabel;
}

export interface Branch {
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
  whatsapp: string;
  lat: number;
  lng: number;
}

export const BRANCHES: Branch[] = [
  {
    name: 'Periyakulam',
    address: 'Kaliamman Kovil Street, Batlagundu Rd, NML Complex, Batlagundu, Tamil Nadu 624202',
    phone: '+91 95972 67124',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.app.goo.gl/AFHK4RWAFomgRNGT6',
    whatsapp: 'https://wa.me/919597267124',
    lat: 10.1637417,
    lng: 77.7594002,
  },
  {
    name: 'Bodi',
    address: 'Kaliamman Kovil Street, Batlagundu Rd, NML Complex, Batlagundu, Tamil Nadu 624202',
    phone: '+91 95972 67124',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.app.goo.gl/AFHK4RWAFomgRNGT6',
    whatsapp: 'https://wa.me/919597267124',
    lat: 10.1637417,
    lng: 77.7594002,
  },
  {
    name: 'Batlagundu',
    address: 'Kaliamman Kovil Street, Batlagundu Rd, NML Complex, Batlagundu, Tamil Nadu 624202',
    phone: '+91 95972 67124',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.app.goo.gl/AFHK4RWAFomgRNGT6',
    whatsapp: 'https://wa.me/919597267124',
    lat: 10.1637417,
    lng: 77.7594002,
  },
  {
    name: 'Aandipatti',
    address: 'Kaliamman Kovil Street, Batlagundu Rd, NML Complex, Batlagundu, Tamil Nadu 624202',
    phone: '+91 95972 67124',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.app.goo.gl/AFHK4RWAFomgRNGT6',
    whatsapp: 'https://wa.me/919597267124',
    lat: 10.1637417,
    lng: 77.7594002,
  },
  {
    name: 'Chinnamanur',
    address: 'Kaliamman Kovil Street, Batlagundu Rd, NML Complex, Batlagundu, Tamil Nadu 624202',
    phone: '+91 95972 67124',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.app.goo.gl/AFHK4RWAFomgRNGT6',
    whatsapp: 'https://wa.me/919597267124',
    lat: 10.1637417,
    lng: 77.7594002,
  },
  {
    name: 'Theni',
    address: 'Kaliamman Kovil Street, Batlagundu Rd, NML Complex, Batlagundu, Tamil Nadu 624202',
    phone: '+91 95972 67124',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.app.goo.gl/AFHK4RWAFomgRNGT6',
    whatsapp: 'https://wa.me/919597267124',
    lat: 10.1637417,
    lng: 77.7594002,
  },
];

export const CONTACT = {
  email: 'info@biggbossmenswear.in',
  phone: '+91 95972 67124',
  whatsapp: 'https://wa.me/919597267124',
  instagram: 'https://www.instagram.com/bigg_boss_menswear_btl?gwpx=MXZoMmZscGlwY2d4Mw==',
  facebook: 'https://facebook.com/biggbossmenswear',
  youtube: 'https://youtube.com/@biggbossmenswear',
} as const;

export const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1920&q=80',
    alt: 'Male model in tailored navy suit and white dress shirt',
    heading: 'BIGG BOSS',
    subheading: 'Dress Like a Boss',
    cta: 'Shop Now',
    ctaLink: '/category/shirts',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',
    alt: 'Male model in crisp white v-neck t-shirt',
    heading: 'NEW ARRIVALS',
    subheading: 'Premium Collection 2026',
    cta: 'Explore',
    ctaLink: '/category/tshirts',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=1920&q=80',
    alt: 'Male model in burgundy t-shirt outdoors',
    heading: 'STYLE REDEFINED',
    subheading: 'Your Wardrobe, Elevated',
    cta: 'Shop Jackets',
    ctaLink: '/category/jackets',
  },
];

export const CATEGORY_CARDS = [
  {
    name: 'Shirts',
    href: '/category/shirts',
    image: 'https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?w=800&q=80',
  },
  {
    name: 'Pants',
    href: '/category/pants',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
  },
  {
    name: 'T-Shirts',
    href: '/category/tshirts',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
  },
];

export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  price: number;
  oldPrice: number;
  image: string;
  images?: string[];
  badge?: string;
  sizes: string[];
  colors: string[];
  description?: string;
  fabric?: string;
  fit?: string;
  views?: number;
  branchStock?: Record<string, number>;
}

const defaultBranchStock = (seed: number): Record<string, number> => ({
  Periyakulam: 4 + (seed % 7),
  Bodi: 2 + ((seed + 2) % 6),
  Batlagundu: 5 + ((seed + 1) % 5),
  Aandipatti: seed % 4 === 0 ? 0 : 3 + (seed % 4),
  Chinnamanur: 3 + ((seed + 3) % 5),
  Theni: 6 + (seed % 8),
});

export const SAMPLE_PRODUCTS: Product[] = [
  // ── Shirts (plain-shirts, checked-shirts, striped-shirts, printed-tie-dye-shirts) ──
  {
    id: 'sh-1',
    name: 'Crisp White Formal Shirt',
    category: 'shirts',
    subCategory: 'plain-shirts',
    price: 899,
    oldPrice: 1399,
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80'],
    badge: 'BESTSELLER',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Sky Blue', 'Pink'],
    description: 'Sharp pure-white cotton formal shirt with structured spread collar.',
    fabric: '100% Premium Cotton Satin',
    fit: 'Tailored Slim Fit',
    views: 145,
    branchStock: defaultBranchStock(1),
  },
  {
    id: 'sh-2',
    name: 'Sky Blue Oxford Plain Shirt',
    category: 'shirts',
    subCategory: 'plain-shirts',
    price: 999,
    oldPrice: 1599,
    image: 'https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Sky Blue', 'White', 'Navy'],
    description: 'Signature sky-blue Oxford shirt with tailored silhouette.',
    fabric: '100% Cotton Oxford',
    fit: 'Tailored Slim Fit',
    views: 96,
    branchStock: defaultBranchStock(10),
  },
  {
    id: 'sh-3',
    name: 'Chambray Blue Casual Shirt',
    category: 'shirts',
    subCategory: 'plain-shirts',
    price: 949,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80'],
    badge: 'HOT',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Navy', 'Black'],
    description: 'Soft washed chambray shirt ideal for everyday wear or layering over tees.',
    fabric: 'Brushed Cotton Chambray',
    fit: 'Regular Fit',
    views: 112,
    branchStock: defaultBranchStock(12),
  },
  {
    id: 'sh-4',
    name: 'Ice Blue Striped Formal Shirt',
    category: 'shirts',
    subCategory: 'striped-shirts',
    price: 1099,
    oldPrice: 1699,
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80'],
    badge: 'TRENDING',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sky Blue', 'White', 'Navy'],
    description: 'Fine vertical striped cotton shirt tailored for sharp office and occasion wear.',
    fabric: '100% Combed Cotton',
    fit: 'Slim Fit',
    views: 89,
    branchStock: defaultBranchStock(11),
  },
  {
    id: 'sh-5',
    name: 'Red & Blue Checked Casual Shirt',
    category: 'shirts',
    subCategory: 'checked-shirts',
    price: 949,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1608391957733-08caeb461b57?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1608391957733-08caeb461b57?w=600&q=80'],
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Red', 'Blue', 'White'],
    description: 'Vibrant red, cobalt-blue, and white plaid cotton casual check shirt.',
    fabric: '100% Brushed Cotton Plaid',
    fit: 'Regular Fit',
    views: 108,
    branchStock: defaultBranchStock(15),
  },
  {
    id: 'sh-6',
    name: 'Botanical Print Camp Collar Shirt',
    category: 'shirts',
    subCategory: 'printed-tie-dye-shirts',
    price: 899,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1653839280015-8ea9c7a775d8?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1653839280015-8ea9c7a775d8?w=600&q=80'],
    badge: 'TRENDING',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Olive', 'Coral'],
    description: 'Relaxed camp-collar printed short-sleeve shirt in breathable viscose cotton.',
    fabric: 'Soft Viscose Cotton Blend',
    fit: 'Relaxed Resort Fit',
    views: 94,
    branchStock: defaultBranchStock(18),
  },
  {
    id: 'na-4',
    name: 'Burgundy & Slate Cotton Shirt',
    category: 'shirts',
    subCategory: 'plain-shirts',
    price: 899,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80'],
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Burgundy', 'Slate', 'White'],
    description: 'Refined woven cotton dress shirts crafted in rich solid tones.',
    fabric: 'Soft Poplin Cotton Blend',
    fit: 'Tailored Fit',
    views: 74,
    branchStock: defaultBranchStock(9),
  },

  // ── Pants (normal-pants, cotton-pants, lycra-pants, baggy-pants, jeans) ──
  {
    id: 'na-3',
    name: 'Beige Linen Cotton Pants',
    category: 'pants',
    subCategory: 'cotton-pants',
    price: 1099,
    oldPrice: 1699,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80'],
    badge: 'NEW',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Beige', 'Khaki', 'Olive'],
    description: 'Airy cotton-linen blend chinos designed for warm weather comfort.',
    fabric: '55% Linen, 45% Cotton',
    fit: 'Slim Tapered',
    views: 118,
    branchStock: defaultBranchStock(5),
  },
  {
    id: 'pt-2',
    name: 'Jet Black Tapered Cotton Pants',
    category: 'pants',
    subCategory: 'cotton-pants',
    price: 1199,
    oldPrice: 1799,
    image: 'https://images.unsplash.com/photo-1584865288642-42078afe6942?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1584865288642-42078afe6942?w=600&q=80'],
    badge: 'HOT',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Charcoal'],
    description: 'Clean tapered black cotton trousers with stretch twill comfort.',
    fabric: '98% Cotton Twill, 2% Elastane',
    fit: 'Slim Tapered Fit',
    views: 104,
    branchStock: defaultBranchStock(6),
  },
  {
    id: 'pt-3',
    name: 'Dark Indigo Straight Pants',
    category: 'pants',
    subCategory: 'normal-pants',
    price: 999,
    oldPrice: 1599,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80'],
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Indigo', 'Navy', 'Black'],
    description: 'Versatile straight-fit trousers that transition from office to evening outings.',
    fabric: 'Stretch Cotton Gabardine',
    fit: 'Regular Straight Fit',
    views: 68,
    branchStock: defaultBranchStock(7),
  },
  {
    id: 'pt-4',
    name: 'Classic Stretch Denim Jeans',
    category: 'pants',
    subCategory: 'jeans',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80'],
    badge: 'BESTSELLER',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Indigo', 'Blue'],
    description: '12oz stretch denim with matte gunmetal hardware.',
    fabric: '99% Cotton, 1% Lycra Denim',
    fit: 'Slim Straight',
    views: 92,
    branchStock: defaultBranchStock(8),
  },
  {
    id: 'pt-5',
    name: 'Black 4-Way Lycra Track Pants',
    category: 'pants',
    subCategory: 'lycra-pants',
    price: 899,
    oldPrice: 1399,
    image: 'https://images.unsplash.com/photo-1554756506-08527a40bcde?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1554756506-08527a40bcde?w=600&q=80'],
    badge: 'NEW',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Charcoal', 'Navy'],
    description: 'Ultra-flexible 4-way stretch Lycra track pants with side-stripe detail.',
    fabric: '4-Way Stretch Poly-Lycra',
    fit: 'Slim Ankle Fit',
    views: 81,
    branchStock: defaultBranchStock(14),
  },
  {
    id: 'pt-6',
    name: 'Stone Relaxed Baggy Pants',
    category: 'pants',
    subCategory: 'baggy-pants',
    price: 1199,
    oldPrice: 1799,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80'],
    badge: 'TRENDING',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Stone', 'Beige', 'Grey'],
    description: 'Relaxed wide-leg streetwear cotton trousers in clean stone finish.',
    fabric: '100% Heavyweight Cotton Twill',
    fit: 'Relaxed Baggy Fit',
    views: 97,
    branchStock: defaultBranchStock(19),
  },

  // ── T-Shirts (oversized-tees, polo-tees, crewneck-tees) ─────
  {
    id: 'na-1',
    name: 'Jet Black 705 Oversized Tee',
    category: 'tshirts',
    subCategory: 'oversized-tees',
    price: 599,
    oldPrice: 999,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80'],
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Charcoal'],
    description: 'Heavyweight 240 GSM jet-black oversized tee with minimal crest print.',
    fabric: '100% Combed Cotton (240 GSM)',
    fit: 'Oversized Drop-Shoulder',
    views: 134,
    branchStock: defaultBranchStock(1),
  },
  {
    id: 'na-2',
    name: 'Classic Black Polo',
    category: 'tshirts',
    subCategory: 'polo-tees',
    price: 799,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1714317438040-0e8584215699?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1714317438040-0e8584215699?w=600&q=80'],
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Grey'],
    description: 'Breathable pique knit black polo with structured collar.',
    fabric: 'Cotton Pique Knit',
    fit: 'Regular Tailored Fit',
    views: 76,
    branchStock: defaultBranchStock(2),
  },
  {
    id: 'ts-3',
    name: 'Minimalist White Crew Tee',
    category: 'tshirts',
    subCategory: 'crewneck-tees',
    price: 599,
    oldPrice: 899,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Grey'],
    description: 'Everyday essential white crewneck t-shirt with reinforced ribbing.',
    fabric: '100% Supima Cotton',
    fit: 'Regular Fit',
    views: 58,
    branchStock: defaultBranchStock(3),
  },
  {
    id: 'ts-4',
    name: 'Black Street Graphic Tee',
    category: 'tshirts',
    subCategory: 'oversized-tees',
    price: 699,
    oldPrice: 1199,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80'],
    badge: 'HOT',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Charcoal'],
    description: 'Washed black streetwear tee with bold chest typography.',
    fabric: '100% Bio-Washed Cotton',
    fit: 'Relaxed Fit',
    views: 64,
    branchStock: defaultBranchStock(4),
  },

  // ── Jackets (bomber-jackets, denim-jackets, windbreakers) ───
  {
    id: 'jk-1',
    name: 'Rust Bomber Jacket',
    category: 'jackets',
    subCategory: 'bomber-jackets',
    price: 1499,
    oldPrice: 2499,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80'],
    badge: 'HOT',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Rust', 'Black', 'Olive'],
    description: 'Structured rust-orange bomber jacket with matte metal zipper.',
    fabric: 'Water-Resistant Nylon Shell',
    fit: 'Structured Bomber Fit',
    views: 95,
    branchStock: defaultBranchStock(13),
  },
  {
    id: 'jk-2',
    name: 'Classic Blue Denim Jacket',
    category: 'jackets',
    subCategory: 'denim-jackets',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1520773514296-e8f92a6356fe?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1520773514296-e8f92a6356fe?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Indigo'],
    description: 'Classic trucker silhouette in washed blue denim with fleece collar.',
    fabric: '100% Heavyweight Denim',
    fit: 'Classic Trucker Fit',
    views: 52,
    branchStock: defaultBranchStock(14),
  },
  {
    id: 'jk-3',
    name: 'Black Biker Leather Jacket',
    category: 'jackets',
    subCategory: 'bomber-jackets',
    price: 1399,
    oldPrice: 2199,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80'],
    sizes: ['M', 'L', 'XL'],
    colors: ['Black'],
    description: 'Sharp black moto biker jacket with asymmetric zip and silver snaps.',
    fabric: 'Premium Faux Leather Shell',
    fit: 'Regular Layering Fit',
    views: 48,
    branchStock: defaultBranchStock(15),
  },
  {
    id: 'jk-4',
    name: 'Charcoal Hooded Windbreaker',
    category: 'jackets',
    subCategory: 'windbreakers',
    price: 1199,
    oldPrice: 1899,
    image: 'https://images.unsplash.com/photo-1542736619-c0911cb5eb12?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1542736619-c0911cb5eb12?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal', 'Black'],
    description: 'Lightweight packable hooded windbreaker built for rides and misty evenings.',
    fabric: 'Windproof Micro-Polyester',
    fit: 'Athletic Fit',
    views: 41,
    branchStock: defaultBranchStock(16),
  },

  // ── Kurtas (cotton-kurtas, festive-kurtas, casual-kurtas) ───
  {
    id: 'kr-1',
    name: 'Ivory Cotton Kurta',
    category: 'kurta',
    subCategory: 'cotton-kurtas',
    price: 799,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1785613590101-84b4cb5d1fb3?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1785613590101-84b4cb5d1fb3?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Ivory', 'White', 'Cream'],
    description: 'Clean mandarin-collar ivory cotton kurta tailored for weddings and festive days.',
    fabric: '100% Handloom-Feel Cotton',
    fit: 'Straight Tailored Fit',
    views: 69,
    branchStock: defaultBranchStock(17),
  },
  {
    id: 'kr-2',
    name: 'Royal Blue Silk Kurta',
    category: 'kurta',
    subCategory: 'festive-kurtas',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1770359993283-a2c2f386584e?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1770359993283-a2c2f386584e?w=600&q=80'],
    badge: 'FESTIVE',
    sizes: ['M', 'L', 'XL'],
    colors: ['Royal Blue', 'Navy', 'Black'],
    description: 'Lustrous royal-blue silk-blend festive kurta with matching trouser set.',
    fabric: 'Art Silk Cotton Blend',
    fit: 'Regular Festive Fit',
    views: 55,
    branchStock: defaultBranchStock(18),
  },
  {
    id: 'kr-3',
    name: 'Black Printed Casual Kurta',
    category: 'kurta',
    subCategory: 'casual-kurtas',
    price: 699,
    oldPrice: 1099,
    image: 'https://images.unsplash.com/photo-1780246331110-54475c957c8b?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1780246331110-54475c957c8b?w=600&q=80'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gold'],
    description: 'Black and gold motif casual kurta that pairs effortlessly with white pants.',
    fabric: '100% Printed Cotton',
    fit: 'Slim Casual Fit',
    views: 44,
    branchStock: defaultBranchStock(19),
  },
  {
    id: 'kr-4',
    name: 'Embroidered Festive Kurta',
    category: 'kurta',
    subCategory: 'festive-kurtas',
    price: 1499,
    oldPrice: 2299,
    image: 'https://images.unsplash.com/photo-1755931450169-513db8303ccf?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1755931450169-513db8303ccf?w=600&q=80'],
    badge: 'PREMIUM',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Ivory', 'Gold'],
    description: 'Signature wedding-ready ivory sherwani kurta featuring fine gold threadwork.',
    fabric: 'Jacquard Silk Blend',
    fit: 'Tailored Fit',
    views: 72,
    branchStock: defaultBranchStock(20),
  },
];

export const getProductsByCategory = (category: string) =>
  category === 'all'
    ? SAMPLE_PRODUCTS
    : category === 'new-arrivals'
    ? SAMPLE_PRODUCTS.filter((p) => p.badge === 'NEW' || p.badge === 'HOT')
    : SAMPLE_PRODUCTS.filter((p) => p.category === category);

export const getProductById = (id: string) =>
  SAMPLE_PRODUCTS.find((p) => p.id === id);

export const LOOKBOOK_IMAGES = [
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=600&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
  'https://images.unsplash.com/photo-1490476323407-63a2b2baa393?w=600&q=80',
];
