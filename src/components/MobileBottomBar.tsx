'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, Search, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function MobileBottomBar() {
  const pathname = usePathname();
  const { cartCount, wishlist, setIsSearchOpen, setIsCartOpen } = useStore();

  const isHome = pathname === '/';
  const isCategories = pathname?.startsWith('/category') ?? false;
  const isWishlist = pathname?.startsWith('/wishlist') ?? false;
  const isCart = pathname?.startsWith('/cart') ?? false;

  const itemBaseClass =
    'flex flex-col items-center gap-0.5 text-[10px] uppercase tracking-wide transition-colors';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="block md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#1C1C1E] text-white border-t border-white/10"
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
          <span>Shop</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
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
          <span className="relative">
            <Heart className="w-5 h-5" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#E2A93B] text-[#1C1C1E] text-[9px] font-bold flex items-center justify-center leading-none">
                {wishlist.length}
              </span>
            )}
          </span>
          <span>Wishlist</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label="Open Cart"
          className={`${itemBaseClass} ${isCart ? 'text-[#E2A93B]' : 'text-white/80 hover:text-white'}`}
        >
          <span className="relative">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#E2A93B] text-[#1C1C1E] text-[9px] font-bold flex items-center justify-center leading-none">
              {cartCount}
            </span>
          </span>
          <span>Cart</span>
        </button>
      </div>
    </nav>
  );
}
