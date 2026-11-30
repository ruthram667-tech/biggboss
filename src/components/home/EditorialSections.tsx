'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

const CATEGORY_BANNERS = [
  {
    title: 'SHIRTS',
    subtitle: 'Plain, Checked, Striped & Resort',
    href: '/category/shirts',
    image:
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=75&fm=webp',
  },
  {
    title: 'JACKETS & BLAZERS',
    subtitle: 'Bombers, Denim & Tailored Layers',
    href: '/category/jackets',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=75&fm=webp',
  },
  {
    title: 'KURTA & ETHNIC',
    subtitle: 'Festive Silk & Cotton Editions',
    href: '/category/kurta',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=75&fm=webp',
  },
];

const revealProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.55, ease: 'easeOut' as const },
};

export function PromoTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <motion.div
        {...revealProps}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* Large Tile: NEW ARRIVALS */}
        <Link
          href="/category/new-arrivals"
          className="group relative overflow-hidden rounded-2xl bg-[#1C1C1E] lg:col-span-7 min-h-[340px] sm:min-h-[440px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1100&q=75&fm=webp"
            alt="New Arrivals Collection at BIGG BOSS MENSWEAR"
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-10 text-white">
            <span className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#E2A93B]">
              SEASON 2026 DROP
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-wide">
              NEW ARRIVALS
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/75">
              Sharp silhouettes, breathable linens, and modern streetwear staples across all 6 Tamil Nadu showrooms.
            </p>
            <div className="mt-6 inline-flex w-fit items-center gap-2.5 bg-[#E2A93B] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] transition group-hover:bg-white">
              <span>Explore Drop</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        {/* Second Tile: BIG CLEARANCE / FESTIVE OFFER */}
        <Link
          href="/category/shirts"
          className="group relative overflow-hidden rounded-2xl bg-[#1C1C1E] lg:col-span-5 min-h-[340px] sm:min-h-[440px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?auto=format&fit=crop&w=900&q=75&fm=webp"
            alt="Big Clearance and Festive Offers"
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-10 text-white">
            <span className="mb-2 inline-block w-fit rounded-full border border-[#E2A93B]/60 bg-[#E2A93B]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[#E2A93B]">
              UP TO 40% OFF
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-wide">
              BIG CLEARANCE / FESTIVE OFFER
            </h2>
            <p className="mt-2 text-sm text-white/75">
              Limited-time festive pricing on signature shirts, cargos, and ethnic wear.
            </p>
            <div className="mt-6 inline-flex w-fit items-center gap-2 border border-white/40 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition group-hover:border-[#E2A93B] group-hover:text-[#E2A93B]">
              <span>Shop Offers</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
}

export function NewProductsGrid() {
  const { products } = useStore();

  // Pick 8 fresh products and ensure each has a second image for hover preview
  const items = products.slice(0, 8).map((p, idx) => ({
    ...p,
    images:
      p.images && p.images.length > 1
        ? p.images
        : [p.image, products[(idx + 3) % products.length]?.image ?? p.image],
  }));

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8">
      <motion.div {...revealProps}>
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E2A93B]">
              JUST LANDED
            </p>
            <h2 className="font-heading mt-1 text-3xl sm:text-4xl font-extrabold text-[#1C1C1E]">
              NEW PRODUCTS
            </h2>
          </div>
          <Link
            href="/category/new-arrivals"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1C1C1E] transition hover:text-[#E2A93B]"
          >
            <span>Browse Collection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/category/new-arrivals"
            className="inline-flex items-center gap-2.5 bg-[#1C1C1E] px-10 py-3.5 text-xs font-extrabold uppercase tracking-[0.22em] text-white transition hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

export function SpecialOffersGrid() {
  const { products } = useStore();

  const discounted = [...products]
    .filter((p) => p.oldPrice > p.price)
    .sort((a, b) => 1 - b.price / b.oldPrice - (1 - a.price / a.oldPrice))
    .slice(0, 4)
    .map((p, idx) => ({
      ...p,
      images:
        p.images && p.images.length > 1
          ? p.images
          : [p.image, products[(idx + 5) % products.length]?.image ?? p.image],
    }));

  return (
    <section className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...revealProps}>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E2A93B]">
                LIMITED TIME DEALS
              </p>
              <h2 className="font-heading mt-1 text-3xl sm:text-4xl font-extrabold text-[#1C1C1E]">
                SPECIAL OFFERS
              </h2>
            </div>
            <Link
              href="/category/shirts"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1C1C1E] transition hover:text-[#E2A93B]"
            >
              <span>All Deals</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {discounted.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showDiscountBadge
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function CategoryBannerTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <motion.div {...revealProps}>
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E2A93B]">
            CURATED DEPARTMENTS
          </p>
          <h2 className="font-heading mt-1 text-3xl sm:text-4xl font-extrabold text-[#1C1C1E]">
            SHOP BY CATEGORY
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CATEGORY_BANNERS.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative flex h-[340px] sm:h-[420px] items-end overflow-hidden rounded-2xl bg-[#1C1C1E] p-7 text-white"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 transition-opacity group-hover:from-black/90" />
              <div className="relative z-10 w-full">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2A93B]">
                  {cat.subtitle}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-wider">
                    {cat.title}
                  </h3>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition group-hover:border-[#E2A93B] group-hover:bg-[#E2A93B] group-hover:text-[#1C1C1E]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
