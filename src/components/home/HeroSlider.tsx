'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '@/lib/constants';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section
      aria-label="Hero showcase"
      className="relative w-full h-screen min-h-[100vh] overflow-hidden bg-[#1C1C1E]"
    >
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        const HeadingTag = index === 0 ? 'h1' : 'h2';

        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              preload={index === 0}
              className="object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Centered text overlay */}
            <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
              <HeadingTag className="font-heading text-6xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-wider">
                {slide.heading}
              </HeadingTag>

              <p className="mt-4 md:mt-6 text-xl md:text-2xl text-[#C0C0C0] tracking-[0.3em] uppercase">
                {slide.subheading}
              </p>

              <Link
                href={slide.ctaLink}
                tabIndex={isActive ? 0 : -1}
                className="mt-8 md:mt-10 inline-flex items-center gap-3 bg-[#E2A93B] hover:bg-[#c9922e] text-white px-10 py-4 text-lg uppercase tracking-widest font-bold transition-colors duration-300"
              >
                <span>{slide.cta}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        );
      })}

      {/* Left arrow */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-[#E2A93B] cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Right arrow */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-[#E2A93B] cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Dot indicators */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3"
        role="tablist"
        aria-label="Slide navigation"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}: ${slide.heading}`}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#E2A93B] scale-125'
                  : 'bg-white opacity-75 hover:opacity-100'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
