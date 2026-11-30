'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, SlidersHorizontal, MessageCircle } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { searchProducts } from '@/lib/searchUtils';
import { ProductCard } from '@/components/ProductCard';

const CATEGORIES = ['all', 'shirts', 'pants', 'tshirts', 'jackets', 'kurta'];
const SIZES = ['all', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34'];
const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Under ₹799', value: 'under-799' },
  { label: '₹800 – ₹1,499', value: '800-1499' },
  { label: '₹1,500+', value: '1500-plus' },
];

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') ?? '';
  const { products } = useStore();

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('all');
  const [size, setSize] = useState('all');
  const [color, setColor] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc'>('relevance');

  const allColors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.colors.forEach((c) => set.add(c)));
    return ['all', ...Array.from(set).sort()];
  }, [products]);

  const filtered = useMemo(() => {
    const base = query.trim() ? searchProducts(products, query) : products;

    const list = base.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (size !== 'all' && !p.sizes.includes(size)) return false;
      if (color !== 'all' && !p.colors.includes(color)) return false;
      if (priceRange === 'under-799' && p.price >= 800) return false;
      if (priceRange === '800-1499' && (p.price < 800 || p.price > 1499)) return false;
      if (priceRange === '1500-plus' && p.price < 1500) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, query, category, size, color, priceRange, sortBy]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.replace(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header & Search Input */}
      <div className="mb-8 border-b border-gray-200 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E2A93B]">
          SEARCH CATALOGUE
        </p>
        <h1 className="font-heading mt-1 text-3xl sm:text-4xl font-extrabold text-[#1C1C1E]">
          {query.trim() ? `RESULTS FOR "${query.trim()}"` : 'ALL PRODUCTS'}
        </h1>

        <form onSubmit={handleSubmit} className="mt-5 flex max-w-xl items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search shirts, pants, kurtas, jackets..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#1C1C1E] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E2A93B] hover:text-[#1C1C1E] cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      {/* Filters & Sort Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl bg-[#F5F5F5] p-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C1C1E]">
          <SlidersHorizontal className="h-4 w-4 text-[#E2A93B]" />
          <span>Filters:</span>
        </span>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1C1E]"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All Categories' : c.toUpperCase()}
            </option>
          ))}
        </select>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          aria-label="Filter by size"
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1C1E]"
        >
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s === 'all' ? 'All Sizes' : `Size ${s}`}
            </option>
          ))}
        </select>

        <select
          value={color}
          onChange={(e) => setColor(e.target.value)}
          aria-label="Filter by color"
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1C1E]"
        >
          {allColors.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All Colors' : c}
            </option>
          ))}
        </select>

        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          aria-label="Filter by price"
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1C1E]"
        >
          {PRICE_RANGES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-gray-500">{filtered.length} items</span>
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'relevance' | 'price-asc' | 'price-desc')
            }
            aria-label="Sort results"
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1C1E]"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-[#F5F5F5] p-10 text-center">
          <p className="font-heading text-2xl font-extrabold text-[#1C1C1E]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-gray-600">
            Try resetting your filters or chat with our showroom team on WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSize('all');
                setColor('all');
                setPriceRange('all');
                setQuery('');
              }}
              className="rounded-lg bg-[#1C1C1E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#E2A93B] hover:text-[#1C1C1E] cursor-pointer"
            >
              Reset All Filters
            </button>
            <Link
              href="https://wa.me/919876543210"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask on WhatsApp</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-gray-500">
          Loading search results...
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}
