import Image from 'next/image';

const LOOKBOOK_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80',
    alt: 'Streetwear menswear editorial look',
    tall: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    alt: 'Casual outdoor menswear portrait',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=600&q=80',
    alt: 'Tailored jacket and trousers style',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80',
    alt: 'Classic smart menswear ensemble',
    tall: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
    alt: 'Contemporary menswear close-up',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1548449112-96a38a643324?w=600&q=80',
    alt: 'Modern urban menswear outfit',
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
