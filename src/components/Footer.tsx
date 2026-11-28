'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Youtube, Mail, Phone, Send } from 'lucide-react';
import { BRANCHES, CONTACT } from '@/lib/constants';

const QUICK_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Branches', href: '/branches' },
  { label: 'Track Order', href: '/track-order' },
  { label: 'Size Guide', href: '/size-guide' },
  { label: 'Return Policy', href: '/return-policy' },
] as const;

const CATEGORY_LINKS = [
  { label: 'Shirts', href: '/category/shirts' },
  { label: 'Pants', href: '/category/pants' },
  { label: 'T-Shirts', href: '/category/tshirts' },
  { label: 'Jackets', href: '/category/jackets' },
  { label: 'Kurta', href: '/category/kurta' },
  { label: 'New Arrivals', href: '/category/new-arrivals' },
] as const;

const SOCIAL_LINKS = [
  { label: 'Instagram', href: CONTACT.instagram, Icon: Instagram },
  { label: 'Facebook', href: CONTACT.facebook, Icon: Facebook },
  { label: 'YouTube', href: CONTACT.youtube, Icon: Youtube },
] as const;

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[#1C1C1E] text-white">
      {/* Subtle Logo Watermark */}
      <Image
        src="/images/logo.jpg"
        alt=""
        width={488}
        height={220}
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-auto opacity-[0.03]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        {/* 4-Column Main Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 - Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.jpg"
                alt="BIGG BOSS MENSWEAR"
                width={488}
                height={220}
                className="w-48 h-auto rounded-sm object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              Premium men&apos;s fashion across Tamil Nadu. Dress like a boss.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#E2A93B] hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wider text-[#E2A93B]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-[#E2A93B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Categories */}
          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wider text-[#E2A93B]">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-[#E2A93B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wider text-[#E2A93B]">
              Get in Touch
            </h3>

            <div className="space-y-2.5 text-sm text-white/75">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#E2A93B]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E2A93B]" />
                <span className="break-all">{CONTACT.email}</span>
              </a>
              <a
                href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#E2A93B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E2A93B]" />
                <span>{CONTACT.phone}</span>
              </a>
            </div>

            <div className="pt-1">
              <p className="mb-2 text-sm font-medium text-white/90">
                Subscribe for exclusive deals
              </p>
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="w-full min-w-0 rounded-l-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#E2A93B] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex shrink-0 items-center justify-center rounded-r-md bg-[#E2A93B] px-3.5 py-2 text-[#1C1C1E] transition-colors hover:bg-[#d1992c]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              {subscribed && (
                <p className="mt-1.5 text-xs text-[#E2A93B]">
                  Thanks for subscribing!
                </p>
              )}
            </div>

            <p className="pt-1 text-sm text-white/50">
              We accept: UPI | Cards | COD
            </p>
          </div>
        </div>

        {/* Branches List */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/70">
          <div className="flex flex-wrap items-center justify-center gap-y-1">
            {BRANCHES.map((branch, index) => (
              <span key={branch.name} className="inline-flex items-center">
                <Link
                  href="/branches"
                  className="transition-colors hover:text-[#E2A93B]"
                >
                  {branch.name}
                </Link>
                {index < BRANCHES.length - 1 && (
                  <span className="mx-2 text-white/30">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>&copy; 2026 BIGG BOSS MENSWEAR. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#E2A93B]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-[#E2A93B]"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
