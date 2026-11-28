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
  { label: 'Home', href: '/' },
  { label: 'Shirts', href: '/category/shirts' },
  { label: 'Pants', href: '/category/pants' },
  { label: 'T-Shirts', href: '/category/tshirts' },
  { label: 'Jackets', href: '/category/jackets' },
  { label: 'Kurta', href: '/category/kurta' },
  { label: 'Branches', href: '/branches' },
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
    lat: 10.1230,
    lng: 77.5940,
  },
  {
    name: 'Bodi',
    address: 'Bazaar Street, Bodi, Theni District, Tamil Nadu 625513',
    phone: '+91 98765 43211',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Bodi+Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543211',
    lat: 10.0100,
    lng: 77.3380,
  },
  {
    name: 'Batlagundu',
    address: 'Main Road, Batlagundu, Dindigul District, Tamil Nadu 624202',
    phone: '+91 98765 43212',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Batlagundu+Dindigul+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543212',
    lat: 10.1640,
    lng: 77.7580,
  },
  {
    name: 'Aandipatti',
    address: 'Bus Stand Road, Aandipatti, Theni District, Tamil Nadu 625512',
    phone: '+91 98765 43213',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Andipatti+Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543213',
    lat: 9.9800,
    lng: 77.6100,
  },
  {
    name: 'Chinnamanur',
    address: 'Main Bazaar, Chinnamanur, Theni District, Tamil Nadu 625515',
    phone: '+91 98765 43214',
    hours: '10:00 AM – 9:00 PM',
    mapUrl: 'https://maps.google.com/?q=Chinnamanur+Theni+Tamil+Nadu',
    whatsapp: 'https://wa.me/919876543214',
    lat: 9.8400,
    lng: 77.3800,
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
  badge?: string;
  sizes: string[];
  colors: string[];
}

export const SAMPLE_PRODUCTS: Product[] = [
  // ── New Arrivals ────────────────────────────────────────────
  {
    id: 'na-1',
    name: 'Neon Yellow Oversized Tee',
    category: 'tshirts',
    price: 599,
    oldPrice: 999,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow', 'Black', 'White'],
  },
  {
    id: 'na-2',
    name: 'Classic Black Polo',
    category: 'tshirts',
    price: 799,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80',
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'White'],
  },
  {
    id: 'na-3',
    name: 'Beige Linen Pants',
    category: 'pants',
    price: 1099,
    oldPrice: 1699,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    badge: 'NEW',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Beige', 'Olive', 'Charcoal'],
  },
  {
    id: 'na-4',
    name: 'Tie-Dye Printed Shirt',
    category: 'shirts',
    price: 899,
    oldPrice: 1499,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
    badge: 'NEW',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Multi', 'Blue', 'Pink'],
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
  },
];

// Helper to filter by category
export const getProductsByCategory = (category: string) =>
  SAMPLE_PRODUCTS.filter((p) => p.category === category);

// ── Lookbook Images ──────────────────────────────────────────
export const LOOKBOOK_IMAGES = [
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=600&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
  'https://images.unsplash.com/photo-1548449112-96a38a643324?w=600&q=80',
];
