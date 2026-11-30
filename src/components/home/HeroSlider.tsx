'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

const EDITORIAL_MODELS = [
  {
    id: 'shirt-look',
    label: 'TAILORED SHIRT',
    src: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=75&fm=webp',
    alt: 'Male model wearing tailored shirt look',
    href: '/category/shirts',
    mobileVisible: true,
  },
  {
    id: 'jacket-look',
    label: 'OUTERWEAR JACKET',
    src: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=75&fm=webp',
    alt: 'Male model wearing streetwear jacket look',
    href: '/category/jackets',
    mobileVisible: true,
  },
  {
    id: 'kurta-look',
    label: 'FESTIVE KURTA',
    src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=75&fm=webp',
    alt: 'Male model wearing festive kurta look',
    href: '/category/kurta',
    mobileVisible: false,
  },
];

export default function HeroSlider() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Parallax: background moves subtly, models move slightly faster
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const modelsY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section
      ref={heroRef}
      aria-label="BIGG BOSS MENSWEAR Editorial Showcase"
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-gradient-to-br from-[#231D18] via-[#171514] to-[#0D0D0E] text-white"
    >
      {/* Subtle Parallax Warm Ambient Layer */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#E2A93B]/10 blur-[140px]" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </motion.div>

      {/* Subtle Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 opacity-[0.045] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Editorial Top Meta Labels (below transparent nav) */}
      <div className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-4 pt-28 sm:px-6 md:pt-36 lg:px-8">
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#C0C0C0]">
          FESTIVE / NEW SEASON
        </span>
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#E2A93B]">
          2026
        </span>
      </div>

      {/* Giant Outlined "BIGG BOSS" Wordmark across the bottom (behind models) */}
      <motion.div
        style={{ y: wordmarkY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-14 sm:bottom-16 z-10 flex items-center justify-center overflow-hidden px-2"
      >
        <p
          className="font-heading whitespace-nowrap text-center text-[17vw] sm:text-[15vw] md:text-[13.5vw] font-extrabold uppercase leading-[0.85] tracking-[0.04em] select-none"
          style={{
            color: 'rgba(192, 192, 192, 0.06)',
            WebkitTextStroke: '1.5px rgba(192, 192, 192, 0.45)',
          }}
        >
          BIGG BOSS
        </p>
      </motion.div>

      {/* 3 Male Models Standing Side by Side (2 on mobile) */}
      <motion.div
        style={{ y: modelsY }}
        className="relative z-20 mx-auto flex h-[calc(100%-175px)] max-w-6xl items-end justify-center gap-3 px-4 pb-24 sm:gap-5 sm:px-6 md:pb-28"
      >
        {EDITORIAL_MODELS.map((model, idx) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 + idx * 0.12, ease: 'easeOut' }}
            className={`group relative h-[78%] sm:h-[86%] flex-1 overflow-hidden rounded-t-2xl border border-white/10 bg-[#1C1C1E]/60 shadow-2xl ${
              model.mobileVisible ? 'block' : 'hidden md:block'
            } ${idx === 1 ? 'md:h-[94%]' : ''}`}
          >
            <Link href={model.href} className="block h-full w-full">
              <Image
                src={model.src}
                alt={model.alt}
                fill
                priority={idx < 2}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Bottom gradient fade so model integrates over wordmark */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                  {model.label}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E2A93B] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTAs + Accessible H1 */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-30 mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <h1 className="sr-only">BIGG BOSS MENSWEAR — Dress Like a Boss</h1>
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.26em] text-[#C0C0C0]">
            Dress Like a Boss &middot; 6 Branches in Tamil Nadu
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/category/shirts"
            className="inline-flex items-center gap-2.5 bg-[#E2A93B] px-7 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#1C1C1E] transition hover:bg-[#c9922e]"
          >
            <span>Shop Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/branches"
            className="inline-flex items-center gap-2 border border-white/35 bg-black/35 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:border-[#E2A93B] hover:text-[#E2A93B]"
          >
            <MapPin className="h-4 w-4 text-[#E2A93B]" />
            <span>Find Nearest Branch</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
