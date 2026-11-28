'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, products, t } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colors.some((c) => c.toLowerCase().includes(q))
    );
  }, [query, products]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-xl bg-white text-[#1C1C1E] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3.5">
          <Search className="h-5 w-5 text-gray-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full text-sm text-[#1C1C1E] placeholder:text-gray-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-[#1C1C1E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            {query.trim() ? `Results (${results.length})` : 'Popular Items'}
          </p>
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No products matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-[#F5F5F5]"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-[#F5F5F5]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#1C1C1E]">
                      {product.name}
                    </p>
                    <p className="text-xs font-semibold text-[#E2A93B]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
