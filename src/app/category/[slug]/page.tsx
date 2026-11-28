'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { SlidersHorizontal, X, RotateCcw, ArrowUpDown } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/lib/constants';

const SIZE_OPTIONS = ['All', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36'] as const;

const PRICE_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'under-799', label: 'Under ₹799' },
  { id: '800-1199', label: '₹800 – ₹1,199' },
  { id: '1200-plus', label: '₹1,200+' },
] as const;

type PriceFilterId = (typeof PRICE_OPTIONS)[number]['id'];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';

const CATEGORY_TITLES: Record<string, string> = {
  all: 'ALL COLLECTION',
  'new-arrivals': 'NEW ARRIVALS',
  shirts: 'SHIRTS',
  pants: 'PANTS',
  tshirts: 'T-SHIRTS',
  jackets: 'JACKETS',
  kurta: 'KURTA',
};

function getCategoryTitle(slug: string): string {
  if (CATEGORY_TITLES[slug]) {
    return CATEGORY_TITLES[slug];
  }
  return slug.replace(/-/g, ' ').toUpperCase();
}

function getDiscountPercent(product: Product): number {
  if (product.oldPrice <= 0 || product.oldPrice <= product.price) return 0;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

interface FilterControlsProps {
  selectedSize: string;
  onSelectSize: (size: string) => void;
  colorOptions: string[];
  selectedColor: string;
  onSelectColor: (color: string) => void;
  selectedPrice: PriceFilterId;
  onSelectPrice: (price: PriceFilterId) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

function FilterControls({
  selectedSize,
  onSelectSize,
  colorOptions,
  selectedColor,
  onSelectColor,
  selectedPrice,
  onSelectPrice,
  hasActiveFilters,
  onClearFilters,
}: FilterControlsProps) {
  return (
    <div className="space-y-7">
      {/* Size Filter */}
      <div>
        <h2 className="text-xs font-bold tracking-widest text-[#1C1C1E] mb-3">
          Size
        </h2>
        <div className="flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(size)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#1C1C1E] text-white border-[#1C1C1E]'
                    : 'bg-white text-[#1C1C1E] border-[#E5E5E5] hover:border-[#1C1C1E]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <h2 className="text-xs font-bold tracking-widest text-[#1C1C1E] mb-3">
          Color
        </h2>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((color) => {
            const active = selectedColor === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() => onSelectColor(color)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#1C1C1E] text-white border-[#1C1C1E]'
                    : 'bg-white text-[#1C1C1E] border-[#E5E5E5] hover:border-[#1C1C1E]'
                }`}
              >
                {color}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h2 className="text-xs font-bold tracking-widest text-[#1C1C1E] mb-3">
          Price
        </h2>
        <div className="flex flex-wrap gap-2">
          {PRICE_OPTIONS.map((option) => {
            const active = selectedPrice === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectPrice(option.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#1C1C1E] text-white border-[#1C1C1E]'
                    : 'bg-white text-[#1C1C1E] border-[#E5E5E5] hover:border-[#1C1C1E]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear Filters */}
      <button
        type="button"
        onClick={onClearFilters}
        disabled={!hasActiveFilters}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#E5E5E5] text-xs font-bold uppercase tracking-wider text-[#1C1C1E] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Clear Filters
      </button>
    </div>
  );
}

function CategoryContent({ slug }: { slug: string }) {
  const { products } = useStore();

  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedPrice, setSelectedPrice] = useState<PriceFilterId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  const categoryProducts = useMemo(() => {
    if (slug === 'all') return products;
    if (slug === 'new-arrivals') {
      return products.filter((p) => p.badge === 'NEW' || p.badge === 'HOT');
    }
    return products.filter((p) => p.category === slug);
  }, [products, slug]);

  const colorOptions = useMemo(() => {
    const uniqueColors = new Set<string>();
    categoryProducts.forEach((p) => {
      p.colors.forEach((c) => uniqueColors.add(c));
    });
    return ['All', ...Array.from(uniqueColors).sort()];
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    const filtered = categoryProducts.filter((product) => {
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize)) {
        return false;
      }

      if (selectedColor !== 'All' && !product.colors.includes(selectedColor)) {
        return false;
      }

      if (selectedPrice === 'under-799' && product.price > 799) {
        return false;
      }
      if (
        selectedPrice === '800-1199' &&
        (product.price < 800 || product.price > 1199)
      ) {
        return false;
      }
      if (selectedPrice === '1200-plus' && product.price < 1200) {
        return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'discount') {
      return [...filtered].sort(
        (a, b) => getDiscountPercent(b) - getDiscountPercent(a)
      );
    }

    return filtered;
  }, [categoryProducts, selectedSize, selectedColor, selectedPrice, sortBy]);

  const activeFilterCount =
    (selectedSize !== 'All' ? 1 : 0) +
    (selectedColor !== 'All' ? 1 : 0) +
    (selectedPrice !== 'all' ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0 || sortBy !== 'featured';

  const resetFilters = () => {
    setSelectedSize('All');
    setSelectedColor('All');
    setSelectedPrice('all');
    setSortBy('featured');
  };

  const title = getCategoryTitle(slug);

  return (
    <div className="min-h-screen bg-white">
      {/* Dark/Minimal Banner Header */}
      <section className="bg-[#1C1C1E] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="flex flex-col gap-2">
            <nav
              aria-label="Breadcrumb"
              className="text-xs text-[#C0C0C0] flex items-center gap-2"
            >
              <Link href="/" className="hover:text-[#E2A93B] transition">
                Home
              </Link>
              <span>/</span>
              <span className="text-white font-medium uppercase">{title}</span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mt-1">
              <div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-wider text-white">
                  {title}
                </h1>
                <div className="h-1 w-14 bg-[#E2A93B] mt-3 rounded-full" />
              </div>

              <p className="text-sm text-[#C0C0C0] font-medium">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Product' : 'Products'}
                {filteredProducts.length !== categoryProducts.length &&
                  ` (of ${categoryProducts.length})`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Top Toolbar: Mobile Filter Toggle + Active Count + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-[#E5E5E5]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1C1E] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#E2A93B] hover:text-[#1C1C1E] transition cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[#E2A93B] text-[#1C1C1E] text-[10px] font-extrabold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1C1E] underline underline-offset-4 hover:text-[#E2A93B] transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear Filters
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <label
              htmlFor="category-sort"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              Sort:
            </label>
            <select
              id="category-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-2 rounded-lg border border-[#E5E5E5] bg-white text-sm font-medium text-[#1C1C1E] focus:outline-none focus:border-[#1C1C1E] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        {/* Sidebar + Product Grid */}
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-[#F5F5F5] rounded-2xl p-6 border border-[#E5E5E5]">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E5E5E5]">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E]">
                  Filter By
                </span>
                {activeFilterCount > 0 && (
                  <span className="text-xs font-bold text-[#E2A93B]">
                    {activeFilterCount} active
                  </span>
                )}
              </div>

              <FilterControls
                selectedSize={selectedSize}
                onSelectSize={setSelectedSize}
                colorOptions={colorOptions}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
                selectedPrice={selectedPrice}
                onSelectPrice={setSelectedPrice}
                hasActiveFilters={hasActiveFilters}
                onClearFilters={resetFilters}
              />
            </div>
          </aside>

          {/* Product Grid / Empty State */}
          <div className="flex-1 min-w-0">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="bg-[#F5F5F5] rounded-2xl border border-[#E5E5E5] py-16 px-6 text-center">
                <p className="text-lg font-extrabold uppercase tracking-wide text-[#1C1C1E] mb-2">
                  No Products Match Your Filters
                </p>
                <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
                  Try adjusting your selected size, color, or price range to explore more styles in {title}.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1C1E] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#E2A93B] hover:text-[#1C1C1E] transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Product Filters"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E5E5] bg-[#1C1C1E] text-white">
              <span className="text-sm font-extrabold uppercase tracking-wider">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <FilterControls
                selectedSize={selectedSize}
                onSelectSize={setSelectedSize}
                colorOptions={colorOptions}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
                selectedPrice={selectedPrice}
                onSelectPrice={setSelectedPrice}
                hasActiveFilters={hasActiveFilters}
                onClearFilters={resetFilters}
              />
            </div>

            <div className="p-4 border-t border-[#E5E5E5] bg-[#F5F5F5]">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full py-3 rounded-lg bg-[#1C1C1E] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#E2A93B] hover:text-[#1C1C1E] transition cursor-pointer"
              >
                Show {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Product' : 'Products'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CategoryPageShell() {
  const params = useParams<{ slug?: string | string[] }>();
  const rawSlug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;
  const slug = (rawSlug ?? 'all').toLowerCase();

  return <CategoryContent key={slug} slug={slug} />;
}

export default function CategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="bg-[#1C1C1E] h-40 animate-pulse" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-xl bg-[#F5F5F5] animate-pulse"
              />
            ))}
          </div>
        </div>
      }
    >
      <CategoryPageShell />
    </Suspense>
  );
}
