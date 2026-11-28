import HeroSlider from '@/components/home/HeroSlider';
import CategoryCards from '@/components/home/CategoryCards';
import ProductCarousel from '@/components/home/ProductCarousel';
import BranchesSection from '@/components/home/BranchesSection';
import StorefrontBanner from '@/components/home/StorefrontBanner';
import LookbookGrid from '@/components/home/LookbookGrid';
import { SAMPLE_PRODUCTS, getProductsByCategory } from '@/lib/constants';

export default function HomePage() {
  const newArrivals = SAMPLE_PRODUCTS.filter((p) => p.badge === 'NEW');
  const jackets = getProductsByCategory('jackets');
  const kurtas = getProductsByCategory('kurta');

  return (
    <main>
      <HeroSlider />
      <CategoryCards />
      <ProductCarousel
        title="NEW ARRIVALS"
        products={newArrivals}
        viewAllHref="/category/new-arrivals"
      />
      <ProductCarousel
        title="JACKETS"
        products={jackets}
        viewAllHref="/category/jackets"
      />
      <ProductCarousel
        title="KURTA COLLECTION"
        products={kurtas}
        viewAllHref="/category/kurta"
      />
      <BranchesSection />
      <StorefrontBanner />
      <LookbookGrid />
    </main>
  );
}
