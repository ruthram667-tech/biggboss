'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
  Mail,
  Phone,
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shirts', href: '/category/shirts' },
  { label: 'Pants', href: '/category/pants' },
  { label: 'T-Shirts', href: '/category/tshirts' },
  { label: 'Jackets', href: '/category/jackets' },
  { label: 'Kurta', href: '/category/kurta' },
  { label: 'Branches', href: '/branches' },
];

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`w-full bg-[#1C1C1E] transition-all duration-300 ${
          isSticky ? 'sticky top-0 z-50 shadow-lg' : 'relative z-40'
        }`}
      >
        {/* 1. Announcement Bar */}
        <div
          className={`w-full overflow-hidden bg-[#E2A93B] text-center text-xs font-medium tracking-wide text-white transition-all duration-300 ${
            isSticky ? 'max-h-0 py-0 opacity-0' : 'max-h-10 py-1 opacity-100'
          }`}
        >
          <p className="px-4">
            Free shipping above ₹999 | Visit any of our 6 branches
          </p>
        </div>

        {/* 2. Main Header Row */}
        <div
          className={`bg-[#1C1C1E] text-white transition-all duration-300 ${
            isSticky ? 'py-2' : 'py-3 md:py-4'
          }`}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
            {/* Left: Mobile Hamburger / Desktop Contact Info */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="inline-flex items-center justify-center rounded-md p-1.5 text-white transition hover:text-[#E2A93B] md:hidden"
                aria-label="Open navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-overlay"
              >
                <Menu className="h-6 w-6" />
              </button>

              <div className="hidden flex-col gap-1 text-xs text-white/80 md:flex lg:flex-row lg:items-center lg:gap-4">
                <a
                  href="mailto:info@biggbossmenswear.in"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#E2A93B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E2A93B]" />
                  <span>info@biggbossmenswear.in</span>
                </a>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#E2A93B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E2A93B]" />
                  <span>+91 98765 43210</span>
                </a>
              </div>
            </div>

            {/* Center: Brand Logo */}
            <div className="flex justify-center">
              <Link
                href="/"
                aria-label="BIGG BOSS MENSWEAR Home"
                className="inline-flex items-center"
              >
                <Image
                  src="/images/logo.jpg"
                  alt="BIGG BOSS MENSWEAR"
                  width={200}
                  height={60}
                  preload
                  className={`object-contain transition-all duration-300 ${
                    isSticky
                      ? 'h-[40px] w-[134px] md:h-[48px] md:w-[160px]'
                      : 'h-[45px] w-[150px] md:h-[60px] md:w-[200px]'
                  }`}
                />
              </Link>
            </div>

            {/* Right: Action Icons */}
            <div className="flex items-center justify-end gap-3 sm:gap-5">
              <button
                type="button"
                aria-label="Search"
                className="inline-flex items-center justify-center p-1 text-white/90 transition hover:text-[#E2A93B]"
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Wishlist"
                className="hidden items-center justify-center p-1 text-white/90 transition hover:text-[#E2A93B] md:inline-flex"
              >
                <Heart className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Account"
                className="hidden items-center justify-center p-1 text-white/90 transition hover:text-[#E2A93B] md:inline-flex"
              >
                <User className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Shopping bag"
                className="relative inline-flex items-center justify-center p-1 text-white/90 transition hover:text-[#E2A93B]"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E2A93B] px-1 text-[10px] font-bold leading-none text-white">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Navigation Row (Desktop) */}
        <nav
          aria-label="Main navigation"
          className={`hidden border-t border-white/10 bg-[#1C1C1E] transition-all duration-300 md:block ${
            isSticky ? 'py-2' : 'py-3'
          }`}
        >
          <ul className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 lg:gap-8">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm uppercase tracking-widest text-white/80 transition hover:text-[#E2A93B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* 5. Mobile Full-Screen Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1C1C1E] p-6 text-white md:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center"
            >
              <Image
                src="/images/logo.jpg"
                alt="BIGG BOSS MENSWEAR"
                width={150}
                height={45}
                className="h-[45px] w-[150px] object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-md p-2 text-white transition hover:text-[#E2A93B]"
              aria-label="Close navigation menu"
            >
              <X className="h-7 w-7" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="my-auto py-8">
            <ul className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-semibold uppercase tracking-widest text-white transition hover:text-[#E2A93B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-sm text-white/80">
            <a
              href="mailto:info@biggbossmenswear.in"
              className="inline-flex items-center gap-2 transition hover:text-[#E2A93B]"
            >
              <Mail className="h-4 w-4 text-[#E2A93B]" />
              <span>info@biggbossmenswear.in</span>
            </a>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 transition hover:text-[#E2A93B]"
            >
              <Phone className="h-4 w-4 text-[#E2A93B]" />
              <span>+91 98765 43210</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
