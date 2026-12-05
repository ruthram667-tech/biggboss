'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Truck,
  X,
  XCircle,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRANCHES, type Product } from '@/lib/constants';
import ProductCard from '@/components/ProductCard';
import ProductReviews from '@/components/ProductReviews';

const CATEGORY_LABELS: Record<string, string> = {
  shirts: 'Shirts',
  pants: 'Pants',
  tshirts: 'T-Shirts',
  jackets: 'Jackets',
  kurta: 'Kurta',
};

const COLOR_HEX_MAP: Record<string, string> = {
  black: '#1C1C1E',
  white: '#FFFFFF',
  yellow: '#FACC15',
  navy: '#1E3A5F',
  grey: '#9CA3AF',
  gray: '#9CA3AF',
  charcoal: '#374151',
  rust: '#B45309',
  beige: '#D6C7B2',
  olive: '#556B2F',
  blue: '#2563EB',
  sky: '#38BDF8',
  maroon: '#7F1D1D',
  red: '#DC2626',
  green: '#15803D',
  gold: '#E2A93B',
  brown: '#78350F',
  cream: '#FEF3C7',
  khaki: '#C3B091',
  denim: '#1D4ED8',
};

const SIZE_GUIDE_ROWS = [
  { size: 'S', chestIn: '36 – 38', waistIn: '28 – 30', lengthIn: '27.0' },
  { size: 'M', chestIn: '38 – 40', waistIn: '30 – 32', lengthIn: '28.0' },
  { size: 'L', chestIn: '40 – 42', waistIn: '32 – 34', lengthIn: '29.0' },
  { size: 'XL', chestIn: '42 – 44', waistIn: '34 – 36', lengthIn: '30.0' },
  { size: 'XXL', chestIn: '44 – 46', waistIn: '36 – 38', lengthIn: '31.0' },
];

const formatPrice = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

function getColorHex(colorName: string): string {
  const normalized = colorName.trim().toLowerCase();
  for (const [key, hex] of Object.entries(COLOR_HEX_MAP)) {
    if (normalized.includes(key)) return hex;
  }
  return '#1C1C1E';
}

function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const router = useRouter();
  const { addToCart, setIsCartOpen, toggleWishlist, isWishlisted } = useStore();

  const galleryImages = useMemo(
    () =>
      product.images && product.images.length > 0
        ? product.images
        : [product.image],
    [product.image, product.images]
  );

  const colors = product.colors.length > 0 ? product.colors : ['Classic'];
  const sizes = product.sizes.length > 0 ? product.sizes : ['M'];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(
    BRANCHES[0]?.name ?? 'Periyakulam'
  );

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSizeGuideOpen]);

  const wishlisted = isWishlisted(product.id);
  const discountPercentage =
    product.oldPrice > product.price && product.oldPrice > 0
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;

  const activeImage = galleryImages[selectedImageIndex] ?? product.image;
  const categoryLabel =
    CATEGORY_LABELS[product.category.toLowerCase()] ??
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  const branchStockCount = product.branchStock?.[selectedBranch] ?? 0;
  const branchInfo = BRANCHES.find((b) => b.name === selectedBranch);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    router.push('/checkout');
  };

  return (
    <div className="bg-white text-[#1C1C1E] pb-20 md:pb-14">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-gray-500 sm:text-sm"
        >
          <Link href="/" className="transition hover:text-[#1C1C1E]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
          <Link
            href={`/category/${product.category}`}
            className="transition hover:text-[#1C1C1E]"
          >
            {categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
          <span className="truncate font-semibold text-[#1C1C1E]">
            {product.name}
          </span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-6">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsZoomed((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsZoomed((prev) => !prev);
                }
              }}
              aria-label={isZoomed ? 'Zoom out product image' : 'Zoom in product image'}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F5F5F5]"
            >
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-transform duration-500 ${
                  isZoomed
                    ? 'scale-125 cursor-zoom-out'
                    : 'cursor-zoom-in hover:scale-125'
                }`}
              />

              {/* Badges overlay */}
              <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap items-center gap-2">
                {product.badge && (
                  <span className="rounded-full bg-[#1C1C1E] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                    {product.badge}
                  </span>
                )}
                {discountPercentage > 0 && (
                  <span className="rounded-full bg-[#E2A93B] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1C1C1E] shadow-sm">
                    {discountPercentage}% OFF
                  </span>
                )}
              </div>

              {/* Zoom Hint Pill */}
              <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#1C1C1E] shadow-sm backdrop-blur-xs">
                {isZoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" />
                    Click to reset
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" />
                    Click to zoom
                  </>
                )}
              </span>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {galleryImages.map((img, idx) => {
                const isActive = idx === selectedImageIndex;
                return (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSelectedImageIndex(idx);
                      setIsZoomed(false);
                    }}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5] border-2 transition ${
                      isActive
                        ? 'border-[#1C1C1E] ring-2 ring-[#E2A93B]/60'
                        : 'border-transparent opacity-75 hover:opacity-100 hover:border-gray-300'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col lg:col-span-6">
            {/* Badges row */}
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {discountPercentage > 0 && (
                <span className="inline-flex items-center rounded-full bg-green-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  {discountPercentage}% OFF
                </span>
              )}
              {product.badge && (
                <span className="inline-flex items-center rounded-full bg-[#E2A93B]/20 border border-[#E2A93B] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1C1C1E]">
                  {product.badge}
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                {categoryLabel}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#1C1C1E] md:text-4xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-extrabold text-[#1C1C1E] md:text-3xl">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice > product.price && (
                <span className="text-base text-gray-400 line-through md:text-lg">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              {discountPercentage > 0 && (
                <span className="text-xs font-bold uppercase tracking-wide text-green-700">
                  Save {formatPrice(product.oldPrice - product.price)}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Inclusive of all taxes · Free delivery above ₹999
            </p>

            {/* Description, Fabric, Fit */}
            <div className="mt-6 space-y-3 border-y border-gray-200 py-5">
              <p className="text-sm leading-relaxed text-gray-700">
                {product.description ??
                  'Crafted for everyday confidence and tailored comfort across Tamil Nadu.'}
              </p>
              <div className="grid grid-cols-1 gap-2 pt-1 text-sm sm:grid-cols-2">
                {product.fabric && (
                  <div className="rounded-lg bg-[#F5F5F5] px-3.5 py-2.5">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      Fabric
                    </span>
                    <span className="font-semibold text-[#1C1C1E]">
                      {product.fabric}
                    </span>
                  </div>
                )}
                {product.fit && (
                  <div className="rounded-lg bg-[#F5F5F5] px-3.5 py-2.5">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      Fit
                    </span>
                    <span className="font-semibold text-[#1C1C1E]">
                      {product.fit}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-6">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Color:{' '}
                  <span className="text-[#1C1C1E]">{selectedColor}</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {colors.map((color) => {
                  const isSelected = color === selectedColor;
                  const swatchHex = getColorHex(color);
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold uppercase tracking-wide transition ${
                        isSelected
                          ? 'border-[#1C1C1E] bg-[#1C1C1E] text-white shadow-sm'
                          : 'border-gray-300 bg-white text-[#1C1C1E] hover:border-[#1C1C1E]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-gray-300"
                        style={{ backgroundColor: swatchHex }}
                        aria-hidden="true"
                      />
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector + Size Guide */}
            <div className="mt-6">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Size: <span className="text-[#1C1C1E]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C1C1E] underline decoration-[#E2A93B] decoration-2 underline-offset-4 transition hover:text-[#E2A93B]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {sizes.map((size) => {
                  const isSelected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={`min-w-12 rounded-lg border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                        isSelected
                          ? 'border-[#1C1C1E] bg-[#1C1C1E] text-white shadow-sm'
                          : 'border-gray-300 bg-white text-[#1C1C1E] hover:border-[#1C1C1E]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="mt-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                {/* Quantity selector */}
                <div className="inline-flex items-center rounded-lg border border-gray-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-12 w-11 items-center justify-center text-[#1C1C1E] transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span
                    aria-label="Quantity"
                    className="w-10 text-center text-sm font-bold text-[#1C1C1E]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-12 w-11 items-center justify-center text-[#1C1C1E] transition hover:bg-gray-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#1C1C1E] px-6 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#E2A93B] hover:text-[#1C1C1E] sm:text-sm"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart
                </button>

                {/* Wishlist Heart Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    wishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
                  aria-pressed={wishlisted}
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition ${
                    wishlisted
                      ? 'border-red-200 bg-red-50 text-red-600'
                      : 'border-gray-300 bg-white text-[#1C1C1E] hover:border-[#1C1C1E]'
                  }`}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      wishlisted ? 'fill-red-500 text-red-500' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Buy Now */}
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-[#E2A93B] bg-[#E2A93B] px-6 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] transition hover:bg-[#1C1C1E] hover:border-[#1C1C1E] hover:text-white sm:text-sm"
              >
                <Zap className="h-4 w-4" />
                Buy Now
              </button>
            </div>

            {/* Check Availability at Branch */}
            <div className="mt-7 rounded-xl border border-gray-200 bg-[#F5F5F5] p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#E2A93B]" />
                <label
                  htmlFor="branch-availability-select"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#1C1C1E]"
                >
                  Check availability at branch
                </label>
              </div>

              <div className="mt-3">
                <select
                  id="branch-availability-select"
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1C1C1E] focus:border-[#1C1C1E] focus:outline-none"
                >
                  {BRANCHES.map((branch) => (
                    <option key={branch.name} value={branch.name}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-3 flex items-start gap-2.5 text-sm">
                {branchStockCount > 0 ? (
                  <>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                    <div>
                      <p className="font-semibold text-green-700">
                        In Stock ({branchStockCount} left) — Ready for pickup today
                      </p>
                      {branchInfo && (
                        <p className="mt-0.5 text-xs text-gray-600">
                          {branchInfo.address} · {branchInfo.hours}
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <div>
                      <p className="font-semibold text-red-600">
                        Out of Stock at this branch — Order online for free delivery above ₹999
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-600">
                        <Truck className="h-3.5 w-3.5" />
                        Fast dispatch across Tamil Nadu
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <ProductReviews productId={product.id} />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-gray-200 pt-12">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E2A93B]">
                  Complete the Look
                </p>
                <h2 className="mt-1 text-xl font-extrabold uppercase tracking-tight text-[#1C1C1E] md:text-2xl">
                  Related Products
                </h2>
              </div>
              <Link
                href={`/category/${product.category}`}
                className="text-xs font-bold uppercase tracking-wider text-[#1C1C1E] underline decoration-[#E2A93B] decoration-2 underline-offset-4 hover:text-[#E2A93B]"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      {isSizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#1C1C1E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div className="flex items-center gap-2">
                <Ruler className="h-5 w-5 text-[#E2A93B]" />
                <h2
                  id="size-guide-title"
                  className="text-lg font-extrabold uppercase tracking-wider"
                >
                  Menswear Size Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="rounded-full p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-[#1C1C1E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-xs text-gray-600">
              All measurements are in inches. If you prefer a relaxed fit or are between sizes, we recommend sizing up.
            </p>

            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1C1C1E] text-xs font-bold uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Chest (in)</th>
                    <th className="px-4 py-3">Waist (in)</th>
                    <th className="px-4 py-3">Length (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr key={row.size} className="hover:bg-[#F5F5F5]">
                      <td className="px-4 py-3 font-extrabold text-[#1C1C1E]">
                        {row.size}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.chestIn}</td>
                      <td className="px-4 py-3 text-gray-700">{row.waistIn}</td>
                      <td className="px-4 py-3 text-gray-700">{row.lengthIn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="rounded-lg bg-[#1C1C1E] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductPageContent() {
  const params = useParams<{ id: string }>();
  const { products } = useStore();

  const rawId = params?.id;
  const productId = Array.isArray(rawId) ? rawId[0] : rawId ?? '';
  const product = products.find((p) => p.id === productId);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    if (sameCategory.length >= 4) return sameCategory.slice(0, 4);
    const others = products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product, products]);

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <span className="rounded-full bg-[#F5F5F5] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gray-500">
          404 · Item Unavailable
        </span>
        <h1 className="mt-4 text-2xl font-extrabold uppercase tracking-tight text-[#1C1C1E] md:text-3xl">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          The item you are looking for may have been sold out or moved. Browse our latest menswear collection instead.
        </p>
        <Link
          href="/category/all"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  return (
    <ProductDetailView
      key={product.id}
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="aspect-[4/5] rounded-xl bg-[#F5F5F5] animate-pulse lg:col-span-6" />
            <div className="space-y-4 lg:col-span-6">
              <div className="h-8 w-3/4 rounded bg-[#F5F5F5] animate-pulse" />
              <div className="h-6 w-1/3 rounded bg-[#F5F5F5] animate-pulse" />
              <div className="h-24 w-full rounded bg-[#F5F5F5] animate-pulse" />
            </div>
          </div>
        </div>
      }
    >
      <ProductPageContent />
    </Suspense>
  );
}
