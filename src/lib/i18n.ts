// ============================================================
// BIGG BOSS MENSWEAR — Bilingual Dictionary (English / தமிழ்)
// ============================================================

export type Lang = 'en' | 'ta';

export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    announcement: 'Free shipping above ₹999 | Visit any of our 6 branches',
    home: 'Home',
    shirts: 'Shirts',
    pants: 'Pants',
    tshirts: 'T-Shirts',
    jackets: 'Jackets',
    kurta: 'Kurta',
    branches: 'Branches',
    shopNow: 'Shop Now',
    viewAll: 'View All',
    newArrivals: 'NEW ARRIVALS',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    checkBranch: 'Check Availability at Branch',
    sizeGuide: 'Size Guide',
    wishlist: 'Wishlist',
    cart: 'Shopping Bag',
    checkout: 'Checkout',
    freeShipping: 'Free Shipping',
    searchPlaceholder: 'Search shirts, pants, kurtas, jackets...',
  },
  ta: {
    announcement: '₹999-க்கு மேல் இலவச டெலிவரி | எங்கள் 6 கிளைகளிலும் வாங்கலாம்',
    home: 'முகப்பு',
    shirts: 'சட்டைகள்',
    pants: 'பேண்ட்கள்',
    tshirts: 'டி-சர்ட்கள்',
    jackets: 'ஜாக்கெட்டுகள்',
    kurta: 'குர்தா',
    branches: 'கிளைகள்',
    shopNow: 'இப்போதே வாங்குங்கள்',
    viewAll: 'அனைத்தையும் பார்',
    newArrivals: 'புதிய வரவுகள்',
    addToCart: 'கூடையில் சேர்',
    buyNow: 'உடனே வாங்கு',
    checkBranch: 'கிளையில் இருப்பு சரிபார்க்கவும்',
    sizeGuide: 'அளவு வழிகாட்டி',
    wishlist: 'விருப்பப் பட்டியல்',
    cart: 'வணிகப் பை',
    checkout: 'பணம் செலுத்து',
    freeShipping: 'இலவச டெலிவரி',
    searchPlaceholder: 'சட்டை, பேண்ட், குர்தா, ஜாக்கெட் தேடுங்கள்...',
  },
};
