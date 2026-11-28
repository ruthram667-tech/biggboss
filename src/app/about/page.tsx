import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Award, Sparkles, ArrowRight } from 'lucide-react';
import { BRANCHES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us | BIGG BOSS MENSWEAR',
  description:
    'Discover the story of BIGG BOSS MENSWEAR — bringing premium men’s shirts, pants, t-shirts, jackets, and kurtas across 6 towns in Tamil Nadu.',
};

const VALUES = [
  {
    icon: Award,
    title: 'Tailored Quality',
    description:
      'Every shirt, trouser, jacket, and kurta is handpicked for breathable fabrics, sharp stitching, and lasting comfort in Tamil Nadu’s climate.',
  },
  {
    icon: Sparkles,
    title: 'Everyday to Festive',
    description:
      'From crisp office formals and weekend oversized tees to wedding-ready kurtas, our racks stay stocked with styles for every occasion.',
  },
  {
    icon: MapPin,
    title: 'Rooted in Theni & Dindigul',
    description:
      'Born in the heart of South Tamil Nadu, we bring big-city menswear trends directly to your hometown at honest, transparent prices.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#1C1C1E]">
      {/* Hero Banner */}
      <section className="bg-[#1C1C1E] text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E2A93B] mb-3">
            Our Story
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide mb-4">
            BIGG BOSS MENSWEAR
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl mx-auto leading-relaxed">
            Dress Like a Boss. Serving modern men across six vibrant towns in Tamil Nadu with
            confident fits, dependable craftsmanship, and warm neighborhood hospitality.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 py-16 space-y-12">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C1C1E]">
            From One Showroom to Six Towns
          </h2>
          <p className="text-sm sm:text-base text-[#1C1C1E]/80 leading-relaxed">
            BIGG BOSS MENSWEAR began with a straightforward promise: men across South Tamil Nadu
            should never have to travel to metro cities to find sharp, contemporary fashion. What
            started as a local destination for crisp cotton shirts and well-tailored trousers has
            grown into a trusted menswear network spanning six thriving towns —{' '}
            <span className="font-semibold text-[#1C1C1E]">
              Periyakulam, Bodi, Batlagundu, Aandipatti, Chinnamanur, and Theni
            </span>
            .
          </p>
          <p className="text-sm sm:text-base text-[#1C1C1E]/80 leading-relaxed">
            Whether you are stepping into a boardroom, heading out with friends, or celebrating a
            family festival, our stylists help you put together an effortless look — both in our
            showrooms and through our online store.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#1C1C1E] text-[#E2A93B]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold mb-2 text-[#1C1C1E]">{title}</h3>
              <p className="text-sm text-[#1C1C1E]/75 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* 6 Towns Showcase */}
        <div className="rounded-xl bg-[#1C1C1E] p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#E2A93B]">
                6 Showrooms in Tamil Nadu
              </p>
              <h2 className="text-xl font-extrabold mt-1">Visit Us in Your Town</h2>
            </div>
            <span className="text-xs text-white/65">Open Daily · 10:00 AM – 9:00 PM</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {BRANCHES.map((branch) => (
              <div
                key={branch.name}
                className="rounded-md border border-white/10 bg-white/5 px-4 py-3"
              >
                <p className="text-sm font-bold text-[#E2A93B]">{branch.name}</p>
                <p className="text-xs text-white/70 mt-0.5 line-clamp-2">{branch.address}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href="/category/all"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#1C1C1E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
          >
            Shop All Collections
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/branches"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#1C1C1E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#1C1C1E] transition-colors hover:bg-[#1C1C1E] hover:text-white"
          >
            <MapPin className="h-4 w-4 text-[#E2A93B]" />
            Explore Our Branches
          </Link>
        </div>
      </section>
    </div>
  );
}
