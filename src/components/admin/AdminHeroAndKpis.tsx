'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Users,
  IndianRupee,
  ShoppingBag,
  Package,
  Plus,
  LogOut,
  ExternalLink,
} from 'lucide-react';

interface AdminHeroAndKpisProps {
  visitorCount: number;
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
  listedProducts: number;
  onAddProductClick: () => void;
  onOrdersClick: () => void;
  onSignOut: () => void;
}

export default function AdminHeroAndKpis({
  visitorCount,
  totalRevenue,
  totalOrders,
  pendingOrders,
  listedProducts,
  onAddProductClick,
  onOrdersClick,
  onSignOut,
}: AdminHeroAndKpisProps) {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: 'easeOut' as const },
      };

  const kpis = [
    {
      label: 'Total Visitors',
      value: visitorCount.toLocaleString('en-IN'),
      note: 'Live session tracked',
      icon: Users,
    },
    {
      label: 'Sales Revenue',
      value: `₹${totalRevenue.toLocaleString('en-IN')}`,
      note: 'All 6 branches & online',
      icon: IndianRupee,
    },
    {
      label: 'Total Orders',
      value: String(totalOrders),
      note: `${pendingOrders} pending dispatch`,
      icon: ShoppingBag,
    },
    {
      label: 'Listed Products',
      value: String(listedProducts),
      note: 'Active in storefront',
      icon: Package,
    },
  ];

  return (
    <>
      {/* 1) HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B0B0C] px-4 pt-6 pb-24 text-white sm:px-6 md:pt-8 md:pb-28 lg:px-8">
        {/* Soft blurred gold glows in two corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#E2A93B]/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#F5D68A]/10 blur-[120px]"
        />

        <motion.div
          {...motionProps}
          className="relative z-10 mx-auto max-w-7xl space-y-6"
        >
          {/* Top Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#E2A93B] bg-[#1C1C1E]">
                <Image
                  src="/images/logo.jpg"
                  alt="BIGG BOSS MENSWEAR"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <p className="truncate text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#E2A93B]">
                BIGG BOSS MENSWEAR &middot; OWNER PORTAL
              </p>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              aria-label="Sign out"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 sm:px-4 text-xs font-bold uppercase tracking-wider text-white/90 transition hover:border-[#E2A93B] hover:text-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B] cursor-pointer"
            >
              <LogOut className="h-4 w-4 text-[#E2A93B]" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>

          {/* Heading & Subtitle */}
          <div>
            <h1 className="font-heading text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Welcome back, <span className="text-[#E2A93B]">Boss</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#C0C0C0]">
              Live store analytics, branch inventory, and customer order dispatch in one place.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onAddProductClick}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E2A93B] px-5 py-2.5 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] shadow-sm transition hover:bg-[#F5D68A] focus:outline-none focus:ring-2 focus:ring-[#F5D68A] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </button>

            <button
              type="button"
              onClick={onOrdersClick}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition hover:border-[#E2A93B] hover:text-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B] cursor-pointer"
            >
              <span>Orders</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E2A93B] px-1.5 text-[11px] font-extrabold text-[#1C1C1E]">
                {pendingOrders}
              </span>
            </button>

            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs font-bold uppercase tracking-wider text-white/75 transition hover:text-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B] rounded-lg"
            >
              <span>View Store</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Thin gold gradient line along the bottom edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#E2A93B] to-transparent"
        />
      </section>

      {/* 2) KPI CARDS (overlapping bottom of hero by ~64px) */}
      <div className="relative z-20 mx-auto -mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 shadow-md transition-shadow hover:shadow-lg"
              >
                {/* 4px gold gradient line on top */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E2A93B] via-[#F5D68A] to-[#E2A93B]"
                />

                <div className="flex items-start justify-between gap-2 pt-1">
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">
                    {kpi.label}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B0B0C] text-[#E2A93B]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-2 truncate text-xl font-extrabold text-[#1C1C1E] sm:text-2xl lg:text-3xl">
                  {kpi.value}
                </p>
                <p className="mt-1 truncate text-xs text-gray-500">{kpi.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
