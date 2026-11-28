'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, Search, Heart, ShoppingBag } from 'lucide-react';

export default function MobileBottomBar() {
  const pathname = usePathname();

  const isHome = pathname === '/';
  const isCategories = pathname?.startsWith('/category') ?? false;
  const isWishlist = pathname?.startsWith('/wishlist') ?? false;
  const isCart = pathname?.startsWith('/cart') ?? false;

  const itemBaseClass =
    'flex flex-col items-center gap-0.5 text-[10px] uppercase tracking-wide transition-colors';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="block md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1C1C1E] text-white border-t border-white/10"
    >
      <div className="flex justify-around items-center py-2">
        <Link
          href="/"
          className={`${itemBaseClass} ${isHome ? 'text-[#E2A93B]' : 'text-white/80 hover:text-white'}`}
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <Link
          href="/category/shirts"
          className={`${itemBaseClass} ${isCategories ? 'text-[#E2A93B]' : 'text-white/80 hover:text-white'}`}
        >
          <LayoutGrid className="w-5 h-5" aria-hidden="true" />
          <span>Categories</span>
        </Link>

        <button
          type="button"
          aria-label="Search"
          className={`${itemBaseClass} text-white/80 hover:text-white cursor-pointer`}
        >
          <Search className="w-5 h-5" aria-hidden="true" />
          <span>Search</span>
        </button>

        <Link
          href="/wishlist"
          className={`${itemBaseClass} ${isWishlist ? 'text-[#E2A93B]' : 'text-white/80 hover:text-white'}`}
        >
          <Heart className="w-5 h-5" aria-hidden="true" />
          <span>Wishlist</span>
        </Link>

        <Link
          href="/cart"
          className={`${itemBaseClass} ${isCart ? 'text-[#E2A93B]' : 'text-white/80 hover:text-white'}`}
        >
          <span className="relative">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#E2A93B] text-[#1C1C1E] text-[9px] font-bold flex items-center justify-center leading-none">
              0
            </span>
          </span>
          <span>Cart</span>
        </Link>
      </div>
    </nav>
  );
}
