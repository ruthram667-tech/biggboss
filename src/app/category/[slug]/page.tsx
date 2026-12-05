'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { SlidersHorizontal, X, FolderOpen, Search, Check } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import {
  SHIRT_FOLDERS,
  PANT_FOLDERS,
  normalizeFolderSlug,
  getFolderLabel,
} from '@/lib/constants';
import ProductCard from '@/components/ProductCard';

const CATEGORY_TITLES: Record<string, string> = {
  shirts: 'SHIRTS',
  pants: 'PANTS',
  tshirts: 'T-SHIRTS',
  jackets: 'JACKETS',
  kurta: 'KURTA COLLECTION',
  'new-arrivals': 'NEW ARRIVALS',
  all: 'ALL COLLECTION',
};

const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36'];

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const slug = (params?.slug || 'all').toLowerCase();
  const { products, trackFolderView } = useStore();

  const [selectedFolder, setSelectedFolder] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [selectedColor, setSelectedColor] = useState<string>('ALL');
  const [priceRange, setPriceRange] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const folders =
    slug === 'shirts' ? SHIRT_FOLDERS : slug === 'pants' ? PANT_FOLDERS : [];

  const baseProducts = useMemo(() => {
    if (slug === 'all') return products;
    if (slug === 'new-arrivals') {
      return products.filter((p) => p.badge === 'NEW' || p.badge === 'HOT');
    }
    return products.filter((p) => p.category === slug);
  }, [products, slug]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => p.colors.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = baseProducts.filter((p) => {
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !(
          p.subCategory &&
          (p.subCategory.toLowerCase().includes(q) ||
            getFolderLabel(p.subCategory).toLowerCase().includes(q))
        ) &&
        !(p.fabric && p.fabric.toLowerCase().includes(q))
      ) {
        return false;
      }
      if (
        selectedFolder !== 'ALL' &&
        normalizeFolderSlug(p.subCategory) !== normalizeFolderSlug(selectedFolder)
      ) {
        return false;
      }
      if (selectedSize !== 'ALL' && !p.sizes.includes(selectedSize)) return false;
      if (selectedColor !== 'ALL' && !p.colors.includes(selectedColor)) return false;
      if (priceRange === 'under799' && p.price >= 800) return false;
      if (priceRange === '800to1199' && (p.price < 800 || p.price > 1199)) return false;
      if (priceRange === '1200plus' && p.price < 1200) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'discount') {
      sorted.sort(
        (a, b) =>
          (1 - b.price / (b.oldPrice || b.price)) -
          (1 - a.price / (a.oldPrice || a.price))
      );
    }
    return sorted;
  }, [
    baseProducts,
    searchQuery,
    selectedFolder,
    selectedSize,
    selectedColor,
    priceRange,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedFolder('ALL');
    setSearchQuery('');
    setSelectedSize('ALL');
    setSelectedColor('ALL');
    setPriceRange('ALL');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Category Header */}
      <div className="bg-[#1C1C1E] py-12 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E2A93B]">
          BIGG BOSS MENSWEAR
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-wider md:text-5xl">
          {CATEGORY_TITLES[slug] ?? slug.toUpperCase()}
        </h1>
        <p className="mt-2 text-sm text-[#C0C0C0]">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Style' : 'Styles'} Available
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10">
        {/* Direct Search Bar */}
        <div className="mx-auto mb-8 max-w-xl">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-[#F5F5F5] px-4 py-2.5 focus-within:border-[#E2A93B] focus-within:bg-white">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search inside ${CATEGORY_TITLES[slug] ?? slug} by name, style, or fabric...`}
              className="w-full bg-transparent text-sm text-[#1C1C1E] placeholder:text-gray-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-gray-400 hover:text-[#1C1C1E]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Folder-Style Sub-Categories (Shirts & Pants) */}
        {folders.length > 0 && (
          <div className="mb-10">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#1C1C1E]">
                Style Folders
              </h2>
              {selectedFolder !== 'ALL' && (
                <button
                  type="button"
                  onClick={() => setSelectedFolder('ALL')}
                  className="text-xs font-bold uppercase text-[#E2A93B] hover:underline"
                >
                  All Folders
                </button>
              )}
            </div>
            <div
              className={`grid gap-3 ${
                folders.length === 4
                  ? 'grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
              }`}
            >
              {folders.map((folder) => {
                const active =
                  selectedFolder !== 'ALL' &&
                  normalizeFolderSlug(selectedFolder) === normalizeFolderSlug(folder.id);
                const folderCount = baseProducts.filter(
                  (p) => normalizeFolderSlug(p.subCategory) === normalizeFolderSlug(folder.id)
                ).length;

                return (
                  <button
                    key={folder.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      const next = active ? 'ALL' : folder.id;
                      setSelectedFolder(next);
                      if (next !== 'ALL') trackFolderView(folder.id);
                    }}
                    className={`group relative overflow-hidden rounded-xl border-2 text-left transition cursor-pointer ${
                      active
                        ? 'border-[#E2A93B] ring-2 ring-[#E2A93B]/35 shadow-lg'
                        : 'border-gray-100 hover:border-[#E2A93B]/60'
                    }`}
                  >
                    <div className="relative h-28 w-full bg-gray-100">
                      <Image
                        src={folder.image}
                        alt={folder.label}
                        fill
                        sizes="240px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className={`absolute inset-0 transition-colors ${
                          active ? 'bg-black/55' : 'bg-black/45'
                        }`}
                      />
                      {active && (
                        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#E2A93B] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#1C1C1E] shadow">
                          <Check className="h-3 w-3" /> Selected
                        </span>
                      )}
                      <div className="absolute inset-x-0 bottom-0 p-3">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[#E2A93B]">
                          <FolderOpen className="h-3 w-3" /> {folderCount}{' '}
                          {folderCount === 1 ? 'Style' : 'Styles'}
                        </span>
                        <p className="text-xs font-extrabold uppercase text-white sm:text-sm">
                          {folder.label}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter & Sort Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1C1C1E] hover:border-[#E2A93B]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#E2A93B]" />
            <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters'}</span>
          </button>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-xs font-bold uppercase text-gray-500">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        {/* Collapsible Filter Panel */}
        {mobileFiltersOpen && (
          <div className="mb-8 grid grid-cols-1 gap-6 rounded-xl bg-[#F5F5F5] p-6 md:grid-cols-3">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase text-[#1C1C1E]">Size</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSize('ALL')}
                  className={`rounded px-2.5 py-1 text-xs font-bold ${
                    selectedSize === 'ALL'
                      ? 'bg-[#1C1C1E] text-white'
                      : 'bg-white text-gray-700'
                  }`}
                >
                  All
                </button>
                {ALL_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`rounded px-2.5 py-1 text-xs font-bold ${
                      selectedSize === sz
                        ? 'bg-[#1C1C1E] text-white'
                        : 'bg-white text-gray-700'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-extrabold uppercase text-[#1C1C1E]">Color</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedColor('ALL')}
                  className={`rounded px-2.5 py-1 text-xs font-bold ${
                    selectedColor === 'ALL'
                      ? 'bg-[#1C1C1E] text-white'
                      : 'bg-white text-gray-700'
                  }`}
                >
                  All
                </button>
                {availableColors.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColor(col)}
                    className={`rounded px-2.5 py-1 text-xs font-bold ${
                      selectedColor === col
                        ? 'bg-[#1C1C1E] text-white'
                        : 'bg-white text-gray-700'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-extrabold uppercase text-[#1C1C1E]">Price</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'under799', label: 'Under ₹799' },
                  { id: '800to1199', label: '₹800 – ₹1,199' },
                  { id: '1200plus', label: '₹1,200+' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPriceRange(opt.id)}
                    className={`rounded px-2.5 py-1 text-xs font-bold ${
                      priceRange === opt.id
                        ? 'bg-[#1C1C1E] text-white'
                        : 'bg-white text-gray-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-xs font-bold uppercase text-[#E2A93B] hover:underline"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}

        {/* Product Grid: 4 columns desktop, 2 mobile */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-xl bg-[#F5F5F5] py-16 text-center">
            <p className="text-base font-bold uppercase text-[#1C1C1E]">
              No products matched your filters
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 bg-[#1C1C1E] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#E2A93B]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
