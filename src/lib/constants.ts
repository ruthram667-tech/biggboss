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

export const SHIRT_FOLDERS: FolderItem[] = [
  {
    id: 'Plain Shirts',
    label: 'Plain Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    tagline: 'Crisp solids & Oxford essentials',
  },
  {
    id: 'Checked Shirts',
    label: 'Checked Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80',
    tagline: 'Classic tartan & brushed twill',
  },
  {
    id: 'Striped Shirts',
    label: 'Striped Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    tagline: 'Vertical tailored & resort stripes',
  },
  {
    id: 'Printed / Tie-Dye Shirts',
    label: 'Printed / Tie-Dye Shirts',
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
    tagline: 'Bold prints & camp-collar vibes',
  },
];

export const PANT_FOLDERS: FolderItem[] = [
  {
    id: 'Normal Pants',
    label: 'Normal Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    tagline: 'Everyday formal & semi-formal fits',
  },
  {
    id: 'Cotton Pants',
    label: 'Cotton Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    tagline: 'Breathable chinos & linen-cotton',
  },
  {
    id: 'Lycra Pants',
    label: 'Lycra Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
    tagline: '4-way stretch comfort trousers',
  },
  {
    id: 'Baggy Pants',
    label: 'Baggy Pants',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    tagline: 'Relaxed streetwear cargos & wide fits',
  },
  {
    id: 'Jeans',
    label: 'Jeans',
    category: 'pants',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    tagline: 'Washed slim & straight denim',
  },
];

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
  phone: '+91 98765 43210',
  whatsapp: 'https://wa.me/919876543210',
  instagram: 'https://instagram.com/biggbossmenswear',
  facebook: 'https://facebook.com/biggbossmenswear',
  youtube: 'https://youtube.com/@biggbossmenswear',
} as const;

export const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1920&q=80',
    alt: 'Man in stylish streetwear standing in front of a shop',
    heading: 'BIGG BOSS',
    subheading: 'Dress Like a Boss',
    cta: 'Shop Now',
    ctaLink: '/category/shirts',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',
    alt: 'Male model in casual fashion outdoor shot',
    heading: 'NEW ARRIVALS',
    subheading: 'Premium Collection 2026',
    cta: 'Explore',
    ctaLink: '/category/tshirts',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=1920&q=80',
    alt: 'Confident man in jacket and pants',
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
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
  },
  {
    name: 'Pants',
    href: '/category/pants',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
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
  // ── Shirts (Plain, Checked, Striped, Printed / Tie-Dye) ─────
  {
    id: 'sh-1',
    name: 'Classic Black Plain Shirt',
    category: 'shirts',
    subCategory: 'Plain Shirts',
    price: 899,
    oldPrice: 1399,
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80',
    badge: 'BESTSELLER',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Navy'],
    description: 'Sharp matte-black cotton plain shirt with structured spread collar.',
    fabric: '100% Premium Cotton Satin',
    fit: 'Tailored Slim Fit',
    views: 145,
    branchStock: defaultBranchStock(1),
  },
  {
    id: 'sh-2',
    name: 'Crisp Oxford White Shirt',
    category: 'shirts',
    subCategory: 'Plain Shirts',
    price: 999,
    oldPrice: 1599,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Black'],
    description: 'Signature heavyweight Oxford button-down shirt with tailored silhouette.',
    fabric: '100% Cotton Oxford',
    fit: 'Tailored Slim Fit',
    views: 96,
    branchStock: defaultBranchStock(10),
  },
  {
    id: 'sh-3',
    name: 'Navy Checked Casual Shirt',
    category: 'shirts',
    subCategory: 'Checked Shirts',
    price: 949,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80',
    badge: 'HOT',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Black', 'Rust'],
    description: 'Brushed twill check shirt ideal for everyday wear or layering over tees.',
    fabric: 'Brushed Cotton Twill',
    fit: 'Regular Fit',
    views: 112,
    branchStock: defaultBranchStock(12),
  },
  {
    id: 'sh-4',
    name: 'Slim Striped Resort Shirt',
    category: 'shirts',
    subCategory: 'Striped Shirts',
    price: 1099,
    oldPrice: 1699,
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    badge: 'TRENDING',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Olive', 'Beige', 'White'],
    description: 'Vertical striped linen-cotton shirt with rolled sleeve tabs.',
    fabric: 'Linen-Cotton Blend',
    fit: 'Slim Fit',
    views: 89,
    branchStock: defaultBranchStock(11),
  },
  {
    id: 'na-4',
    name: 'Tie-Dye Printed Shirt',
    category: 'shirts',
    subCategory: 'Printed / Tie-Dye Shirts',
    price: 899,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    ],
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Multi', 'Blue', 'Pink'],
    description: 'Statement resort-collar printed shirt crafted in fluid viscose-cotton.',
    fabric: 'Soft Viscose Cotton Blend',
    fit: 'Relaxed Camp Collar',
    views: 74,
    branchStock: defaultBranchStock(9),
  },

  // ── Pants (Normal, Cotton, Lycra, Baggy, Jeans) ─────────────
  {
    id: 'na-3',
    name: 'Beige Linen Cotton Pants',
    category: 'pants',
    subCategory: 'Cotton Pants',
    price: 1099,
    oldPrice: 1699,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    badge: 'NEW',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Beige', 'Olive', 'Charcoal'],
    description: 'Airy cotton-linen blend trousers designed for warm weather comfort.',
    fabric: '55% Linen, 45% Cotton',
    fit: 'Slim Tapered',
    views: 118,
    branchStock: defaultBranchStock(5),
  },
  {
    id: 'pt-2',
    name: 'Jet Black Baggy Cargo Pants',
    category: 'pants',
    subCategory: 'Baggy Pants',
    price: 1199,
    oldPrice: 1799,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    badge: 'HOT',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Olive', 'Khaki'],
    description: '6-pocket utility baggy cargo trousers with stretch twill comfort.',
    fabric: '98% Cotton Twill, 2% Elastane',
    fit: 'Relaxed Baggy Fit',
    views: 104,
    branchStock: defaultBranchStock(6),
  },
  {
    id: 'pt-3',
    name: 'Classic Navy Normal Pants',
    category: 'pants',
    subCategory: 'Normal Pants',
    price: 999,
    oldPrice: 1599,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Navy', 'Beige', 'Black'],
    description: 'Versatile tailored trousers that transition from office to evening outings.',
    fabric: 'Stretch Cotton Gabardine',
    fit: 'Regular Straight Fit',
    views: 68,
    branchStock: defaultBranchStock(7),
  },
  {
    id: 'pt-4',
    name: 'Washed Charcoal Denim Jeans',
    category: 'pants',
    subCategory: 'Jeans',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    badge: 'BESTSELLER',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Charcoal', 'Blue', 'Black'],
    description: '12oz stretch denim with subtle whisker wash and matte gunmetal hardware.',
    fabric: '99% Cotton, 1% Lycra Denim',
    fit: 'Slim Straight',
    views: 92,
    branchStock: defaultBranchStock(8),
  },
  {
    id: 'pt-5',
    name: 'Slate 4-Way Lycra Pants',
    category: 'pants',
    subCategory: 'Lycra Pants',
    price: 899,
    oldPrice: 1399,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
    badge: 'NEW',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Charcoal', 'Black', 'Navy'],
    description: 'Ultra-flexible 4-way stretch Lycra ankle-fit pants for all-day movement.',
    fabric: '4-Way Stretch Poly-Lycra',
    fit: 'Slim Ankle Fit',
    views: 81,
    branchStock: defaultBranchStock(14),
  },

  // ── T-Shirts ────────────────────────────────────────────────
  {
    id: 'na-1',
    name: 'Neon Yellow Oversized Tee',
    category: 'tshirts',
    subCategory: 'Oversized Tees',
    price: 599,
    oldPrice: 999,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow', 'Black', 'White'],
    description: 'Heavyweight 240 GSM drop-shoulder oversized tee built for bold street style.',
    fabric: '100% Combed Cotton (240 GSM)',
    fit: 'Oversized Drop-Shoulder',
    views: 134,
    branchStock: defaultBranchStock(1),
  },
  {
    id: 'na-2',
    name: 'Classic Black Polo',
    category: 'tshirts',
    subCategory: 'Polo Tees',
    price: 799,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80',
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'White'],
    description: 'Breathable pique knit polo with structured collar and subtle gold embroidery.',
    fabric: 'Cotton Pique Knit',
    fit: 'Regular Tailored Fit',
    views: 76,
    branchStock: defaultBranchStock(2),
  },
  {
    id: 'ts-3',
    name: 'Minimalist White Crew Tee',
    category: 'tshirts',
    subCategory: 'Crewneck Tees',
    price: 599,
    oldPrice: 899,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Grey'],
    description: 'Everyday essential crewneck t-shirt with reinforced ribbing.',
    fabric: '100% Supima Cotton',
    fit: 'Regular Fit',
    views: 58,
    branchStock: defaultBranchStock(3),
  },
  {
    id: 'ts-4',
    name: 'Charcoal Street Graphic Tee',
    category: 'tshirts',
    subCategory: 'Oversized Tees',
    price: 699,
    oldPrice: 1199,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    badge: 'HOT',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Black'],
    description: 'Washed charcoal streetwear tee with high-density puff print typography.',
    fabric: '100% Bio-Washed Cotton',
    fit: 'Relaxed Fit',
    views: 64,
    branchStock: defaultBranchStock(4),
  },

  // ── Jackets ─────────────────────────────────────────────────
  {
    id: 'jk-1',
    name: 'Rust Bomber Jacket',
    category: 'jackets',
    subCategory: 'Bomber Jackets',
    price: 1499,
    oldPrice: 2499,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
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
    name: 'Black Denim Jacket',
    category: 'jackets',
    subCategory: 'Denim Jackets',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Blue'],
    description: 'Classic trucker silhouette in washed jet-black denim.',
    fabric: '100% Heavyweight Denim',
    fit: 'Classic Trucker Fit',
    views: 52,
    branchStock: defaultBranchStock(14),
  },
  {
    id: 'jk-3',
    name: 'Olive Utility Jacket',
    category: 'jackets',
    subCategory: 'Utility Jackets',
    price: 1399,
    oldPrice: 2199,
    image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&q=80',
    sizes: ['M', 'L', 'XL'],
    colors: ['Olive', 'Khaki'],
    description: 'Multi-pocket field jacket with storm flap and breathable cotton lining.',
    fabric: 'Cotton Ripstop Canvas',
    fit: 'Regular Layering Fit',
    views: 48,
    branchStock: defaultBranchStock(15),
  },
  {
    id: 'jk-4',
    name: 'Navy Windbreaker',
    category: 'jackets',
    subCategory: 'Windbreakers',
    price: 1199,
    oldPrice: 1899,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Black', 'Grey'],
    description: 'Lightweight packable windbreaker built for rides and misty evenings.',
    fabric: 'Windproof Micro-Polyester',
    fit: 'Athletic Fit',
    views: 41,
    branchStock: defaultBranchStock(16),
  },

  // ── Kurtas ──────────────────────────────────────────────────
  {
    id: 'kr-1',
    name: 'White Cotton Kurta',
    category: 'kurta',
    subCategory: 'Cotton Kurtas',
    price: 799,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Cream'],
    description: 'Clean mandarin-collar cotton kurta tailored for weddings and festive days.',
    fabric: '100% Handloom-Feel Cotton',
    fit: 'Straight Tailored Fit',
    views: 69,
    branchStock: defaultBranchStock(17),
  },
  {
    id: 'kr-2',
    name: 'Navy Silk Kurta',
    category: 'kurta',
    subCategory: 'Festive Kurtas',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    badge: 'FESTIVE',
    sizes: ['M', 'L', 'XL'],
    colors: ['Navy', 'Maroon', 'Black'],
    description: 'Lustrous silk-blend festive kurta with subtle tonal placket detailing.',
    fabric: 'Art Silk Cotton Blend',
    fit: 'Regular Festive Fit',
    views: 55,
    branchStock: defaultBranchStock(18),
  },
  {
    id: 'kr-3',
    name: 'Printed Casual Kurta',
    category: 'kurta',
    subCategory: 'Casual Kurtas',
    price: 699,
    oldPrice: 1099,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Green', 'Rust'],
    description: 'Short-length casual kurta pairs effortlessly with jeans or linen pants.',
    fabric: '100% Printed Cotton',
    fit: 'Slim Casual Fit',
    views: 44,
    branchStock: defaultBranchStock(19),
  },
  {
    id: 'kr-4',
    name: 'Embroidered Festive Kurta',
    category: 'kurta',
    subCategory: 'Festive Kurtas',
    price: 1499,
    oldPrice: 2299,
    image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80',
    badge: 'PREMIUM',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Gold', 'Ivory', 'Black'],
    description: 'Signature wedding-ready kurta featuring fine gold threadwork.',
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
  'https://images.unsplash.com/photo-1548449112-96a38a643324?w=600&q=80',
];
