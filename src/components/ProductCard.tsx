'use client';

import { useState } from 'react';
import { Heart, ShoppingBag, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import type { Product } from '@/lib/constants';

export interface ProductCardData {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  images?: string[];
  badge?: string;
  sizes?: string[];
  colors?: string[];
  category?: string;
  subCategory?: string;
}

export type ProductCardProps =
  | (ProductCardData & { showDiscountBadge?: boolean })
  | { product: ProductCardData; showDiscountBadge?: boolean };

const formatPrice = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

export function ProductCard(props: ProductCardProps) {
  const data = 'product' in props ? props.product : props;
  const showDiscountBadge = props.showDiscountBadge ?? false;
  const { id, name, price, oldPrice, image, images, badge, sizes, colors } = data;
  const secondImage =
    images &&
    images.length > 1 &&
    Boolean(images[1]) &&
    images[1] !== image &&
    images[1] !== images[0]
      ? images[1]
      : undefined;

  const router = useRouter();
  const { isWishlisted, toggleWishlist, addToCart, setIsCartOpen, trackProductView, products } =
    useStore();

  const availableSizes = sizes && sizes.length > 0 ? sizes : ['S', 'M', 'L', 'XL', 'XXL'];
  const defaultColor = colors && colors.length > 0 ? colors[0] : 'Standard';
  const [selectedSize, setSelectedSize] = useState<string>(availableSizes[0]);

  const wishlisted = isWishlisted(id);
  const discountPercentage =
    oldPrice > 0 ? Math.round((1 - price / oldPrice) * 100) : 0;

  const resolveFullProduct = (): Product => {
    const found = products.find((p) => p.id === id);
    if (found) return found;
    return {
      id,
      name,
      category: data.category ?? 'shirts',
      subCategory: data.subCategory,
      price,
      oldPrice,
      image,
      badge,
      sizes: availableSizes,
      colors: colors ?? [defaultColor],
    };
  };

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(resolveFullProduct(), selectedSize, defaultColor, 1);
    setIsCartOpen(true);
  };

  const handleBuyNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(resolveFullProduct(), selectedSize, defaultColor, 1);
    router.push('/checkout');
  };

  return (
    <div className="product-card flex flex-col justify-between bg-white rounded-xl overflow-hidden border border-gray-100 group">
      <Link
        href={`/product/${id}`}
        onClick={() => trackProductView(id)}
        className="block"
      >
        <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden rounded-xl m-3">
          <Image
            src={image}
            alt={name}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transition-all duration-500 ${
              secondImage
                ? 'group-hover:opacity-0'
                : 'group-hover:scale-105'
            }`}
          />
          {secondImage && (
            <Image
              src={secondImage}
              alt={`${name} alternate view`}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:scale-105"
            />
          )}

          {showDiscountBadge && discountPercentage > 0 ? (
            <span className="absolute top-3 left-3 bg-[#E2A93B] text-[#1C1C1E] text-[10px] px-2.5 py-1 rounded-full font-extrabold uppercase tracking-wider">
              -{discountPercentage}%
            </span>
          ) : badge ? (
            <span className="absolute top-3 left-3 bg-[#1C1C1E] text-white text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
              {badge}
            </span>
          ) : null}

          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label={wishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
            aria-pressed={wishlisted}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#E2A93B] hover:text-white transition"
          >
            <Heart
              className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : ''}`}
            />
          </button>
        </div>

        <div className="px-4 pt-1">
          <p className="text-sm font-bold text-[#1C1C1E] line-clamp-1 mb-1.5">
            {name}
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-base font-extrabold text-[#1C1C1E]">
              {formatPrice(price)}
            </span>
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(oldPrice)}
            </span>
            {discountPercentage > 0 && (
              <span className="text-[11px] text-green-600 font-bold">
                {discountPercentage}% OFF
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Size Selector + Action Buttons */}
      <div className="px-4 pb-4 space-y-2.5">
        <div className="flex flex-wrap items-center gap-1">
          {availableSizes.slice(0, 5).map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize(sz)}
              className={`px-2 py-0.5 text-[10px] font-bold rounded border transition ${
                selectedSize === sz
                  ? 'border-[#1C1C1E] bg-[#1C1C1E] text-white'
                  : 'border-gray-200 text-gray-600 hover:border-[#1C1C1E]'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex items-center justify-center gap-1 bg-[#1C1C1E] text-white py-2 px-2 rounded-lg text-[11px] font-bold uppercase tracking-wide hover:bg-[#333] transition"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center gap-1 bg-[#E2A93B] text-[#1C1C1E] py-2 px-2 rounded-lg text-[11px] font-bold uppercase tracking-wide hover:bg-[#d1992c] transition"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Buy Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
