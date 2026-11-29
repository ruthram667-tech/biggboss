'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import type { Product } from '@/lib/constants';

export interface ProductCarouselProps {
  title: string;
  products?: Product[];
  categoryFilter?: 'new-arrivals' | 'jackets' | 'kurta' | 'shirts' | 'pants' | 'tshirts';
  viewAllHref: string;
}

export function ProductCarousel({
  title,
  products: propProducts,
  categoryFilter,
  viewAllHref,
}: ProductCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { products: storeProducts } = useStore();

  const items = categoryFilter
    ? storeProducts.filter((p) =>
        categoryFilter === 'new-arrivals'
          ? p.badge === 'NEW' || p.badge === 'HOT'
          : p.category === categoryFilter
      )
    : propProducts ?? [];

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  return (
    <section className="max-w-7xl mx-auto py-16 px-4">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center uppercase tracking-wide mb-2">
        {title}
      </h2>
      <div className="w-20 h-1 bg-[#E2A93B] mx-auto mb-12" />

      <div className="relative">
        <button
          type="button"
          onClick={() => handleScroll('left')}
          aria-label={`Scroll ${title} left`}
          className="hidden md:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg hover:bg-[#E2A93B] hover:text-white transition cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={scrollContainerRef}
          className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((product) => (
            <div
              key={product.id}
              className="min-w-[230px] sm:min-w-[260px] md:min-w-[280px] snap-start flex-shrink-0"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleScroll('right')}
          aria-label={`Scroll ${title} right`}
          className="hidden md:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg hover:bg-[#E2A93B] hover:text-white transition cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <Link
        href={viewAllHref}
        className="mt-10 mx-auto block w-fit bg-[#1C1C1E] text-white px-8 py-3 rounded-none uppercase text-sm tracking-widest font-bold hover:bg-[#E2A93B] transition"
      >
        View All
      </Link>
    </section>
  );
}

export default ProductCarousel;
