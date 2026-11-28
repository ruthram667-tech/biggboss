import Image from 'next/image';
import Link from 'next/link';

/**
 * Full-width storefront banner highlighting BIGG BOSS MENSWEAR branch locations.
 */
export function StorefrontBanner() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      <Image
        src="/images/logo.jpg"
        alt="BIGG BOSS MENSWEAR Storefront"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-wider text-center">
          NOW OPEN IN 6 TOWNS
        </h2>
        <p className="text-sm md:text-lg text-[#C0C0C0] tracking-widest text-center mt-4">
          Periyakulam • Bodi • Batlagundu • Aandipatti • Chinnamanur • Theni
        </p>
        <Link
          href="/branches"
          className="mt-8 bg-[#E2A93B] text-white px-8 py-3 uppercase tracking-widest font-bold hover:bg-[#c9922e] transition"
        >
          Find Your Nearest Branch
        </Link>
      </div>
    </section>
  );
}

export default StorefrontBanner;
