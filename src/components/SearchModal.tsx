'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  TrendingUp,
  Clock,
  ArrowRight,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { searchProducts, getAvailableBranches } from '@/lib/searchUtils';

const TRENDING_CHIPS = [
  'Oversized tee',
  'Linen shirt',
  'Kurta',
  'Jackets',
  'Baggy pants',
];

const SUGGESTED_CATEGORIES = [
  { label: 'Shirts', href: '/category/shirts' },
  { label: 'Pants', href: '/category/pants' },
  { label: 'T-Shirts', href: '/category/tshirts' },
  { label: 'Jackets', href: '/category/jackets' },
  { label: 'Kurta', href: '/category/kurta' },
];

const RECENT_KEY = 'bb_recent_searches';

export default function SearchModal() {
  const router = useRouter();
  const { isSearchOpen, setIsSearchOpen, products, trackProductView } = useStore();

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const saved = localStorage.getItem(RECENT_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setRecentSearches(parsed.slice(0, 6));
          }
        }
      } catch {
        // ignore
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isSearchOpen]);

  // 300ms debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Escape & body scroll lock
  useEffect(() => {
    if (!isSearchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, setIsSearchOpen]);

  const saveRecent = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...recentSearches.filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    setRecentSearches(next);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const clearRecent = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      // ignore
    }
  };

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    return searchProducts(products, debouncedQuery);
  }, [debouncedQuery, products]);

  const popularProducts = useMemo(() => products.slice(0, 4), [products]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim();
    if (!clean) return;
    saveRecent(clean);
    setIsSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(clean)}`);
  };

  const handleChipClick = (term: string) => {
    setQuery(term);
    setDebouncedQuery(term);
    saveRecent(term);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#0D0D0F]/95 text-white backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen product search"
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 pt-6 sm:px-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E2A93B]">
              BIGG BOSS SEARCH
            </span>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80 transition hover:border-[#E2A93B] hover:text-[#E2A93B] cursor-pointer"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Large Centered Input */}
          <div className="mx-auto mt-6 w-full max-w-4xl px-4 sm:px-6">
            <form onSubmit={handleSubmit} className="relative flex items-center border-b-2 border-white/20 pb-3 focus-within:border-[#E2A93B] transition-colors">
              <Search className="h-6 w-6 shrink-0 text-[#E2A93B]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shirts, pants, jackets... (or தமிழ்)"
                className="w-full bg-transparent px-4 text-lg sm:text-2xl md:text-3xl font-semibold text-white placeholder:text-white/35 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setDebouncedQuery('');
                  }}
                  aria-label="Clear search query"
                  className="mr-2 rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Submit search"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E2A93B] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#1C1C1E] transition hover:bg-white cursor-pointer"
              >
                <span className="hidden sm:inline">Search</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Body */}
          <div className="mx-auto mt-6 w-full max-w-4xl flex-1 overflow-y-auto px-4 pb-12 sm:px-6">
            {!debouncedQuery.trim() ? (
              <div className="space-y-8">
                {/* Trending Searches */}
                <div>
                  <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    <TrendingUp className="h-3.5 w-3.5 text-[#E2A93B]" />
                    <span>Trending Searches</span>
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {TRENDING_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleChipClick(chip)}
                        className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 transition hover:border-[#E2A93B] hover:bg-[#E2A93B] hover:text-[#1C1C1E] cursor-pointer"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                        <Clock className="h-3.5 w-3.5 text-[#E2A93B]" />
                        <span>Recent Searches</span>
                      </p>
                      <button
                        type="button"
                        onClick={clearRecent}
                        className="text-[11px] font-semibold uppercase tracking-wider text-white/40 hover:text-[#E2A93B] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => handleChipClick(term)}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/75 transition hover:border-[#E2A93B] hover:text-[#E2A93B] cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Popular Items */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    Popular Right Now
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {popularProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        onClick={() => {
                          trackProductView(product.id);
                          setIsSearchOpen(false);
                        }}
                        className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-[#E2A93B]/60 hover:bg-white/[0.08]"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#1C1C1E]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-white">
                            {product.name}
                          </p>
                          <p className="text-[11px] uppercase tracking-wider text-white/50">
                            {product.category}
                          </p>
                          <p className="mt-1 text-sm font-extrabold text-[#E2A93B]">
                            ₹{product.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : results.length === 0 ? (
              /* Empty State */
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 text-center">
                <p className="font-heading text-xl sm:text-2xl font-extrabold text-white">
                  No results found for &ldquo;{debouncedQuery}&rdquo;
                </p>
                <p className="mt-2 text-sm text-white/60">
                  Try another keyword, check spelling, or ask our showroom team directly on WhatsApp.
                </p>

                {/* Suggested Categories */}
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {SUGGESTED_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={() => setIsSearchOpen(false)}
                      className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white/85 transition hover:border-[#E2A93B] hover:text-[#E2A93B]"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <div className="mt-6">
                  <a
                    href={`https://wa.me/919597267124?text=${encodeURIComponent(
                      `Hi BIGG BOSS MENSWEAR, I'm looking for "${debouncedQuery}". Is it available?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>

                {/* Popular Products Fallback */}
                <div className="mt-8 text-left">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    Popular Products
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {popularProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 transition hover:border-[#E2A93B]"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#1C1C1E]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-white">
                            {product.name}
                          </p>
                          <p className="text-xs font-bold text-[#E2A93B]">
                            ₹{product.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Live Results */
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    Live Suggestions ({results.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      saveRecent(debouncedQuery);
                      setIsSearchOpen(false);
                      router.push(`/search?q=${encodeURIComponent(debouncedQuery.trim())}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E2A93B] hover:underline cursor-pointer"
                  >
                    <span>View all results & filters</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {results.slice(0, 8).map((product) => {
                    const branches = getAvailableBranches(product);
                    return (
                      <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        onClick={() => {
                          saveRecent(debouncedQuery);
                          trackProductView(product.id);
                          setIsSearchOpen(false);
                        }}
                        className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-[#E2A93B] hover:bg-white/[0.08]"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#1C1C1E]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-white">
                            {product.name}
                          </p>
                          <div className="mt-0.5 flex items-center gap-2 text-xs">
                            <span className="font-extrabold text-[#E2A93B]">
                              ₹{product.price.toLocaleString('en-IN')}
                            </span>
                            <span className="uppercase tracking-wider text-white/45">
                              {product.category}
                            </span>
                          </div>
                          <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-white/60">
                            <MapPin className="h-3 w-3 shrink-0 text-[#E2A93B]" />
                            <span className="truncate">
                              Available at: {branches.slice(0, 3).join(', ')}
                              {branches.length > 3 ? ` +${branches.length - 3}` : ''}
                            </span>
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
