import Image from 'next/image';
import Link from 'next/link';
import { CATEGORY_CARDS } from '@/lib/constants';

/**
 * Displays three portrait category cards ("Shirts", "Pants", "T-Shirts")
 * for the home page "SHOP BY CATEGORY" section.
 */
export function CategoryCards() {
  return (
    <section className="max-w-7xl mx-auto py-16 md:py-24 px-4">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12">
        SHOP BY CATEGORY
        <span className="block w-20 h-1 bg-gold mx-auto mt-4" aria-hidden="true" />
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CATEGORY_CARDS.map((category) => (
          <Link
            key={category.href}
            href={category.href}
            className="relative block aspect-[3/4] overflow-hidden rounded-lg group cursor-pointer"
          >
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-center">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-wider">
                {category.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategoryCards;
