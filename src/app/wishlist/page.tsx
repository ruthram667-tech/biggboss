'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import type { Product } from '@/lib/constants';

const formatPrice = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

export default function WishlistPage() {
  const { wishlist, products, toggleWishlist, addToCart, setIsCartOpen } = useStore();

  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  const handleMoveToBag = (product: Product) => {
    const defaultSize = product.sizes[0] ?? 'M';
    const defaultColor = product.colors[0] ?? 'Black';
    addToCart(product, defaultSize, defaultColor, 1);
    toggleWishlist(product.id);
    setIsCartOpen(true);
  };

  return (
    <div className="bg-white min-h-screen pb-24 md:pb-16">
      {/* Page Header */}
      <section className="bg-[#1C1C1E] text-white py-12 md:py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B] mb-2">
              SAVED STYLES
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              MY WISHLIST ({savedProducts.length})
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <Link
              href="/category/all"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E2A93B] hover:text-white transition"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        {savedProducts.length === 0 ? (
          /* Empty State */
          <div className="max-w-md mx-auto text-center py-16 px-6 bg-[#F5F5F5] rounded-2xl">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-sm">
              <Heart className="w-8 h-8 text-[#E2A93B]" />
            </div>
            <h2 className="text-xl md:text-2xl font-extrabold uppercase text-[#1C1C1E] mb-2">
              Your Wishlist is Empty
            </h2>
            <p className="text-sm text-gray-500 mb-7">
              Save your favourite shirts, pants, jackets, and kurtas here so you can easily move them to your bag later.
            </p>
            <Link
              href="/category/all"
              className="inline-flex items-center justify-center gap-2 bg-[#1C1C1E] text-white px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#E2A93B] transition"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          /* Wishlist Grid */
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {savedProducts.map((product) => {
              const discountPercentage =
                product.oldPrice > 0
                  ? Math.round((1 - product.price / product.oldPrice) * 100)
                  : 0;

              return (
                <div
                  key={product.id}
                  className="bg-white border border-gray-200/90 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <Link href={`/product/${product.id}`} className="block group">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden m-2.5 md:m-3 rounded-lg">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.badge && (
                          <span className="absolute top-2.5 left-2.5 bg-[#1C1C1E] text-white text-[10px] md:text-xs px-2.5 py-1 rounded-full font-bold uppercase">
                            {product.badge}
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="px-3 md:px-4 pt-1 pb-3">
                      <Link
                        href={`/product/${product.id}`}
                        className="text-sm font-bold text-[#1C1C1E] hover:text-[#E2A93B] transition line-clamp-2 mb-1.5"
                      >
                        {product.name}
                      </Link>

                      <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                        <span className="text-sm md:text-base font-extrabold text-[#1C1C1E]">
                          {formatPrice(product.price)}
                        </span>
                        {product.oldPrice > product.price && (
                          <span className="text-xs text-gray-400 line-through">
                            {formatPrice(product.oldPrice)}
                          </span>
                        )}
                        {discountPercentage > 0 && (
                          <span className="text-[11px] text-green-600 font-bold">
                            {discountPercentage}% OFF
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-3 md:p-4 pt-0 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => handleMoveToBag(product)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#1C1C1E] text-white py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#E2A93B] transition cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 border border-gray-200 text-gray-600 py-2 px-3 rounded-lg text-xs font-semibold hover:border-red-300 hover:text-red-600 hover:bg-red-50/60 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
