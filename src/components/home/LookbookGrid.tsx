import Image from 'next/image';
import { LOOKBOOK_IMAGES } from '@/lib/constants';

const LOOKBOOK_ITEMS = [
  {
    src: LOOKBOOK_IMAGES[0],
    alt: 'Tailored navy suit menswear editorial look',
    tall: true,
  },
  {
    src: LOOKBOOK_IMAGES[1],
    alt: 'Casual white tee menswear portrait',
    tall: false,
  },
  {
    src: LOOKBOOK_IMAGES[2],
    alt: 'Outdoor casual burgundy tee menswear style',
    tall: false,
  },
  {
    src: LOOKBOOK_IMAGES[3],
    alt: 'Classic dark charcoal formal menswear ensemble',
    tall: true,
  },
  {
    src: LOOKBOOK_IMAGES[4],
    alt: 'Contemporary knit menswear studio look',
    tall: false,
  },
  {
    src: LOOKBOOK_IMAGES[5],
    alt: 'Modern urban black quilted jacket outfit',
    tall: false,
  },
] as const;

/**
 * Masonry-style editorial lookbook grid showcasing BIGG BOSS MENSWEAR styling.
 */
export function LookbookGrid() {
  return (
    <section className="max-w-7xl mx-auto py-16 md:py-24 px-4">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center uppercase mb-2">
        LOOKBOOK
      </h2>
      <p className="text-gray-500 text-center mb-4">
        Style inspiration from BIGG BOSS
      </p>
      <div className="w-20 h-1 bg-[#E2A93B] mx-auto mb-12" />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[260px]">
        {LOOKBOOK_ITEMS.map((item, index) => (
          <div
            key={item.src}
            className={`relative overflow-hidden rounded-lg group cursor-pointer ${
              item.tall ? 'row-span-2' : ''
            }`}
          >
            <Image
              src={item.src}
              alt={`${item.alt} ${index + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default LookbookGrid;
