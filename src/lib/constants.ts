// ============================================================
// BIGG BOSS MENSWEAR — Global Constants & Data
// ============================================================

// ── Brand Colors ─────────────────────────────────────────────
export const COLORS = {
  charcoal: '#1C1C1E',
  silver: '#C0C0C0',
  gold: '#E2A93B',
  white: '#FFFFFF',
  offWhite: '#F5F5F5',
  lightGray: '#E5E5E5',
} as const;

// ── Navigation Links ─────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home', key: 'home', href: '/' },
  { label: 'Shirts', key: 'shirts', href: '/category/shirts' },
  { label: 'Pants', key: 'pants', href: '/category/pants' },
  { label: 'T-Shirts', key: 'tshirts', href: '/category/tshirts' },
  { label: 'Jackets', key: 'jackets', href: '/category/jackets' },
  { label: 'Kurta', key: 'kurta', href: '/category/kurta' },
  { label: 'Branches', key: 'branches', href: '/branches' },
] as const;

// ── Branch Data ──────────────────────────────────────────────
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
    address: 'Main Road, Periyakulam, Theni District, Tamil Nadu 625601',
    phone: '+91 98765 43210',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Periyakulam+Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543210',
    lat: 10.123,
    lng: 77.594,
  },
  {
    name: 'Bodi',
    address: 'Bazaar Street, Bodi, Theni District, Tamil Nadu 625513',
    phone: '+91 98765 43211',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Bodi+Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543211',
    lat: 10.01,
    lng: 77.338,
  },
  {
    name: 'Batlagundu',
    address: 'Main Road, Batlagundu, Dindigul District, Tamil Nadu 624202',
    phone: '+91 98765 43212',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Batlagundu+Dindigul+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543212',
    lat: 10.164,
    lng: 77.758,
  },
  {
    name: 'Aandipatti',
    address: 'Bus Stand Road, Aandipatti, Theni District, Tamil Nadu 625512',
    phone: '+91 98765 43213',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Andipatti+Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543213',
    lat: 9.98,
    lng: 77.61,
  },
  {
    name: 'Chinnamanur',
    address: 'Main Bazaar, Chinnamanur, Theni District, Tamil Nadu 625515',
    phone: '+91 98765 43214',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Chinnamanur+Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543214',
    lat: 9.84,
    lng: 77.38,
  },
  {
    name: 'Theni',
    address: 'Anna Nagar, Theni, Tamil Nadu 625531',
    phone: '+91 98765 43215',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543215',
    lat: 10.0104,
    lng: 77.4768,
  },
];

// ── Contact Info ─────────────────────────────────────────────
export const CONTACT = {
  email: 'info@biggbossmenswear.in',
  phone: '+91 98765 43210',
  whatsapp: 'https://wa.me/919876543210',
  instagram: 'https://instagram.com/biggbossmenswear',
  facebook: 'https://facebook.com/biggbossmenswear',
  youtube: 'https://youtube.com/@biggbossmenswear',
} as const;

// ── Hero Slides ──────────────────────────────────────────────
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

// ── Category Cards ───────────────────────────────────────────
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

// ── Sample Products ──────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  category: string;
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
  // ── T-Shirts & New Arrivals ─────────────────────────────────
  {
    id: 'na-1',
    name: 'Neon Yellow Oversized Tee',
    category: 'tshirts',
    price: 599,
    oldPrice: 999,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    ],
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow', 'Black', 'White'],
    description: 'Heavyweight 240 GSM drop-shoulder oversized tee built for bold Tamil Nadu street style.',
    fabric: '100% Combed Cotton (240 GSM)',
    fit: 'Oversized Drop-Shoulder',
    branchStock: defaultBranchStock(1),
  },
  {
    id: 'na-2',
    name: 'Classic Black Polo',
    category: 'tshirts',
    price: 799,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80',
    ],
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'White'],
    description: 'Breathable pique knit polo with structured collar and subtle gold crest embroidery.',
    fabric: 'Cotton Pique Knit',
    fit: 'Regular Tailored Fit',
    branchStock: defaultBranchStock(2),
  },
  {
    id: 'ts-3',
    name: 'Minimalist White Crew Tee',
    category: 'tshirts',
    price: 599,
    oldPrice: 899,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Grey'],
    description: 'Everyday essential crewneck t-shirt with reinforced ribbing and soft enzyme wash.',
    fabric: '100% Supima Cotton',
    fit: 'Regular Fit',
    branchStock: defaultBranchStock(3),
  },
  {
    id: 'ts-4',
    name: 'Charcoal Street Graphic Tee',
    category: 'tshirts',
    price: 699,
    oldPrice: 1199,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    badge: 'HOT',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Black'],
    description: 'Washed charcoal streetwear tee with high-density puff print typography.',
    fabric: '100% Bio-Washed Cotton',
    fit: 'Relaxed Fit',
    branchStock: defaultBranchStock(4),
  },

  // ── Pants ───────────────────────────────────────────────────
  {
    id: 'na-3',
    name: 'Beige Linen Pants',
    category: 'pants',
    price: 1099,
    oldPrice: 1699,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    ],
    badge: 'NEW',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Beige', 'Olive', 'Charcoal'],
    description: 'Airy cotton-linen blend trousers designed for warm weather comfort with a sharp tapered leg.',
    fabric: '55% Linen, 45% Cotton',
    fit: 'Slim Tapered',
    branchStock: defaultBranchStock(5),
  },
  {
    id: 'pt-2',
    name: 'Jet Black Cargo Joggers',
    category: 'pants',
    price: 1199,
    oldPrice: 1799,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    badge: 'HOT',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Olive', 'Khaki'],
    description: '6-pocket utility cargo trousers with stretch twill comfort and clean ankle finish.',
    fabric: '98% Cotton Twill, 2% Elastane',
    fit: 'Tapered Cargo Fit',
    branchStock: defaultBranchStock(6),
  },
  {
    id: 'pt-3',
    name: 'Classic Navy Chinos',
    category: 'pants',
    price: 999,
    oldPrice: 1599,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Navy', 'Beige', 'Black'],
    description: 'Versatile stretch chinos that transition effortlessly from office to evening outings.',
    fabric: 'Stretch Cotton Gabardine',
    fit: 'Slim Fit',
    branchStock: defaultBranchStock(7),
  },
  {
    id: 'pt-4',
    name: 'Washed Charcoal Denim',
    category: 'pants',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Charcoal', 'Blue', 'Black'],
    description: '12oz stretch denim with subtle whisker wash and matte gunmetal hardware.',
    fabric: '99% Cotton, 1% Lycra Denim',
    fit: 'Slim Straight',
    branchStock: defaultBranchStock(8),
  },

  // ── Shirts ──────────────────────────────────────────────────
  {
    id: 'na-4',
    name: 'Tie-Dye Printed Shirt',
    category: 'shirts',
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
    description: 'Statement resort-collar printed shirt crafted in fluid viscose-cotton for weekend style.',
    fabric: 'Soft Viscose Cotton Blend',
    fit: 'Relaxed Camp Collar',
    branchStock: defaultBranchStock(9),
  },
  {
    id: 'sh-2',
    name: 'Crisp Oxford White Shirt',
    category: 'shirts',
    price: 999,
    oldPrice: 1599,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Black'],
    description: 'Signature heavyweight Oxford button-down shirt with tailored silhouette.',
    fabric: '100% Cotton Oxford',
    fit: 'Tailored Slim Fit',
    branchStock: defaultBranchStock(10),
  },
  {
    id: 'sh-3',
    name: 'Olive Linen Casual Shirt',
    category: 'shirts',
    price: 1099,
    oldPrice: 1699,
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    badge: 'TRENDING',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Olive', 'Beige', 'White'],
    description: 'Breathable pure-feel linen shirt with rolled sleeve tabs and mother-of-pearl buttons.',
    fabric: 'Linen-Cotton Blend',
    fit: 'Regular Fit',
    branchStock: defaultBranchStock(11),
  },
  {
    id: 'sh-4',
    name: 'Midnight Check Flannel',
    category: 'shirts',
    price: 949,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Rust'],
    description: 'Brushed twill check shirt ideal for layering over white or black tees.',
    fabric: 'Brushed Cotton Twill',
    fit: 'Regular Fit',
    branchStock: defaultBranchStock(12),
  },

  // ── Jackets ─────────────────────────────────────────────────
  {
    id: 'jk-1',
    name: 'Rust Bomber Jacket',
    category: 'jackets',
    price: 1499,
    oldPrice: 2499,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    badge: 'HOT',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Rust', 'Black', 'Olive'],
    description: 'Structured rust-orange bomber jacket with matte metal zipper and quilted lining.',
    fabric: 'Water-Resistant Nylon Shell',
    fit: 'Structured Bomber Fit',
    branchStock: defaultBranchStock(13),
  },
  {
    id: 'jk-2',
    name: 'Black Denim Jacket',
    category: 'jackets',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Blue'],
    description: 'Classic trucker silhouette in washed jet-black denim with antique silver buttons.',
    fabric: '100% Heavyweight Denim',
    fit: 'Classic Trucker Fit',
    branchStock: defaultBranchStock(14),
  },
  {
    id: 'jk-3',
    name: 'Olive Utility Jacket',
    category: 'jackets',
    price: 1399,
    oldPrice: 2199,
    image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&q=80',
    sizes: ['M', 'L', 'XL'],
    colors: ['Olive', 'Khaki'],
    description: 'Multi-pocket field jacket with storm flap and breathable cotton lining.',
    fabric: 'Cotton Ripstop Canvas',
    fit: 'Regular Layering Fit',
    branchStock: defaultBranchStock(15),
  },
  {
    id: 'jk-4',
    name: 'Navy Windbreaker',
    category: 'jackets',
    price: 1199,
    oldPrice: 1899,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Black', 'Grey'],
    description: 'Lightweight packable windbreaker built for rides and misty hill-station evenings.',
    fabric: 'Windproof Micro-Polyester',
    fit: 'Athletic Fit',
    branchStock: defaultBranchStock(16),
  },

  // ── Kurtas ──────────────────────────────────────────────────
  {
    id: 'kr-1',
    name: 'White Cotton Kurta',
    category: 'kurta',
    price: 799,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Cream'],
    description: 'Clean mandarin-collar cotton kurta tailored for temple visits, weddings, and festive days.',
    fabric: '100% Handloom-Feel Cotton',
    fit: 'Straight Tailored Fit',
    branchStock: defaultBranchStock(17),
  },
  {
    id: 'kr-2',
    name: 'Navy Silk Kurta',
    category: 'kurta',
    price: 1299,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    badge: 'FESTIVE',
    sizes: ['M', 'L', 'XL'],
    colors: ['Navy', 'Maroon', 'Black'],
    description: 'Lustrous silk-blend festive kurta with subtle tonal placket detailing.',
    fabric: 'Art Silk Cotton Blend',
    fit: 'Regular Festive Fit',
    branchStock: defaultBranchStock(18),
  },
  {
    id: 'kr-3',
    name: 'Printed Casual Kurta',
    category: 'kurta',
    price: 699,
    oldPrice: 1099,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Green', 'Rust'],
    description: 'Short-length casual kurta pairs effortlessly with jeans or beige linen pants.',
    fabric: '100% Printed Cotton',
    fit: 'Slim Casual Fit',
    branchStock: defaultBranchStock(19),
  },
  {
    id: 'kr-4',
    name: 'Embroidered Festive Kurta',
    category: 'kurta',
    price: 1499,
    oldPrice: 2299,
    image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80',
    badge: 'PREMIUM',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Gold', 'Ivory', 'Black'],
    description: 'Signature wedding-ready kurta featuring fine gold threadwork on the collar and cuffs.',
    fabric: 'Jacquard Silk Blend',
    fit: 'Tailored Fit',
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

// ── Lookbook Images ──────────────────────────────────────────
export const LOOKBOOK_IMAGES = [
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=600&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
  'https://images.unsplash.com/photo-1548449112-96a38a643324?w=600&q=80',
];
