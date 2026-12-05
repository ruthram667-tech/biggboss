'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Search,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Menu,
  X,
  Mail,
  Phone,
  Globe,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { key: 'home', href: '/' },
  { key: 'shirts', href: '/category/shirts' },
  { key: 'pants', href: '/category/pants' },
  { key: 'tshirts', href: '/category/tshirts' },
  { key: 'jackets', href: '/category/jackets' },
  { key: 'kurta', href: '/category/kurta' },
  { key: 'branches', href: '/branches' },
];

export default function Header() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isHomeTop = pathname === '/' && !isSticky;
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    lang,
    setLang,
    t,
    user,
  } = useStore();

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

  const toggleLanguage = () => setLang(lang === 'en' ? 'ta' : 'en');

  return (
    <>
      <header
        className={`w-full transition-all duration-300 ${
          isHomeTop
            ? 'fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent'
            : isSticky
            ? 'sticky top-0 z-40 bg-[#1C1C1E] shadow-lg'
            : 'relative z-30 bg-[#1C1C1E]'
        }`}
      >
        {/* 1. Announcement Bar */}
        <div
          className={`w-full overflow-hidden bg-[#E2A93B] text-center text-xs font-medium tracking-wide text-white transition-all duration-300 ${
            isSticky || isHomeTop ? 'max-h-0 py-0 opacity-0' : 'max-h-10 py-1.5 opacity-100'
          }`}
        >
          <p className="px-4">{t('announcement')}</p>
        </div>

        {/* 2. Main Header Row */}
        <div
          className={`text-white transition-all duration-300 ${
            isHomeTop ? 'bg-transparent py-3' : isSticky ? 'bg-[#1C1C1E] py-2' : 'bg-[#1C1C1E] py-3 md:py-4'
          }`}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
            {/* Left: Mobile Hamburger + Desktop Contact & Language Toggle */}
            <div className="flex items-center gap-2">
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

              <div className="hidden flex-wrap items-center gap-3 text-xs text-white/80 md:flex">
                <a
                  href="mailto:info@biggbossmenswear.in"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#E2A93B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E2A93B]" />
                  <span className="hidden lg:inline">info@biggbossmenswear.in</span>
                </a>
                <a
                  href="tel:+919597267124"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#E2A93B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E2A93B]" />
                  <span>+91 95972 67124</span>
                </a>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  aria-label="Toggle language between English and Tamil"
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white/90 transition hover:border-[#E2A93B] hover:text-[#E2A93B]"
                >
                  <Globe className="h-3 w-3 text-[#E2A93B]" />
                  <span>{lang === 'en' ? 'EN / தமிழ்' : 'தமிழ் / EN'}</span>
                </button>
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
                  priority
                  className={`object-contain transition-all duration-300 ${
                    isSticky
                      ? 'h-[40px] w-[134px] md:h-[48px] md:w-[160px]'
                      : 'h-[45px] w-[150px] md:h-[60px] md:w-[200px]'
                  }`}
                />
              </Link>
            </div>

            {/* Right: Search, Wishlist, Cart, Admin Login */}
            <div className="flex items-center justify-end gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
                className="inline-flex items-center justify-center p-1 text-white/90 transition hover:text-[#E2A93B]"
              >
                <Search className="h-5 w-5" />
              </button>

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative hidden items-center justify-center p-1 text-white/90 transition hover:text-[#E2A93B] md:inline-flex"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E2A93B] px-1 text-[10px] font-bold leading-none text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label="Shopping bag"
                className="relative inline-flex items-center justify-center p-1 text-white/90 transition hover:text-[#E2A93B]"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E2A93B] px-1 text-[10px] font-bold leading-none text-white">
                  {cartCount}
                </span>
              </button>

              {/* Top-Right Admin Login Trigger */}
              <Link
                href={user?.isAdmin ? '/admin' : '/login'}
                aria-label="Admin Login"
                title={user?.isAdmin ? 'Open Admin Dashboard' : 'Admin Login'}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white/90 transition hover:border-[#E2A93B] hover:text-[#E2A93B]"
              >
                <ShieldCheck className="h-4 w-4 text-[#E2A93B]" />
                <span className="hidden sm:inline">
                  {user?.isAdmin ? 'Admin' : 'Login'}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* 3. Navigation Row (Desktop) */}
        <nav
          aria-label="Main navigation"
          className={`hidden border-t border-b border-white/15 transition-all duration-300 md:block ${
            isHomeTop ? 'bg-transparent py-2.5' : isSticky ? 'bg-[#1C1C1E] py-2' : 'bg-[#1C1C1E] py-3'
          }`}
        >
          <ul className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 lg:gap-8">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm uppercase tracking-widest text-white/80 transition hover:text-[#E2A93B]"
                >
                  {t(item.key)}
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
            <ul className="flex flex-col items-center gap-5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-semibold uppercase tracking-widest text-white transition hover:text-[#E2A93B]"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-1.5 text-xs font-bold text-[#E2A93B]"
                >
                  <Globe className="h-4 w-4" />
                  <span>{lang === 'en' ? 'Switch to தமிழ்' : 'Switch to English'}</span>
                </button>
              </li>
              <li>
                <Link
                  href={user?.isAdmin ? '/admin' : '/login'}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-widest text-[#E2A93B]"
                >
                  {user?.isAdmin ? 'Admin Dashboard' : 'Owner / Admin Login'}
                </Link>
              </li>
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
              href="tel:+919597267124"
              className="inline-flex items-center gap-2 transition hover:text-[#E2A93B]"
            >
              <Phone className="h-4 w-4 text-[#E2A93B]" />
              <span>+91 95972 67124</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
