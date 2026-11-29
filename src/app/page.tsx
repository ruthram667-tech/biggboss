import HeroSlider from '@/components/home/HeroSlider';
import CategoryCards from '@/components/home/CategoryCards';
import FolderCollections from '@/components/home/FolderCollections';
import ProductCarousel from '@/components/home/ProductCarousel';
import BranchesSection from '@/components/home/BranchesSection';
import StorefrontBanner from '@/components/home/StorefrontBanner';
import LookbookGrid from '@/components/home/LookbookGrid';

export default function HomePage() {
  return (
    <div>
      <HeroSlider />
      <CategoryCards />
      <FolderCollections />
      <ProductCarousel
        title="NEW ARRIVALS"
        categoryFilter="new-arrivals"
        viewAllHref="/category/new-arrivals"
      />
      <ProductCarousel
        title="JACKETS"
        categoryFilter="jackets"
        viewAllHref="/category/jackets"
      />
      <ProductCarousel
        title="KURTA COLLECTION"
        categoryFilter="kurta"
        viewAllHref="/category/kurta"
      />
      <BranchesSection />
      <StorefrontBanner />
      <LookbookGrid />
    </div>
  );
}
