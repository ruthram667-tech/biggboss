'use client';

import { Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export interface ProductCardData {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  badge?: string;
}

export type ProductCardProps =
  | ProductCardData
  | { product: ProductCardData };

const formatPrice = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

export function ProductCard(props: ProductCardProps) {
  const { id, name, price, oldPrice, image, badge } =
    'product' in props ? props.product : props;
  const { isWishlisted, toggleWishlist } = useStore();
  const wishlisted = isWishlisted(id);

  const discountPercentage =
    oldPrice > 0 ? Math.round((1 - price / oldPrice) * 100) : 0;

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  return (
    <Link href={`/product/${id}`} className="block">
      <div className="product-card bg-white rounded-xl overflow-hidden group cursor-pointer">
        <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden rounded-xl m-3">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {badge && (
            <span className="absolute top-3 left-3 bg-[#1C1C1E] text-white text-xs px-3 py-1 rounded-full font-bold uppercase">
              {badge}
            </span>
          )}

          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label={wishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
            aria-pressed={wishlisted}
            className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#E2A93B] hover:text-white transition"
          >
            <Heart
              className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : ''}`}
            />
          </button>
        </div>

        <div className="p-4 pt-2">
          <p className="text-sm font-semibold text-[#1C1C1E] line-clamp-2 mb-2">
            {name}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base md:text-lg font-bold text-[#1C1C1E]">
              {formatPrice(price)}
            </span>
            <span className="text-xs md:text-sm text-gray-400 line-through">
              {formatPrice(oldPrice)}
            </span>
            {discountPercentage > 0 && (
              <span className="text-xs text-green-600 font-semibold">
                {`${discountPercentage}% OFF`}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
