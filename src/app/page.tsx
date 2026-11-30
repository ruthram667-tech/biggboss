import CinematicIntro from '@/components/CinematicIntro';
import HeroSlider from '@/components/home/HeroSlider';
import {
  PromoTiles,
  NewProductsGrid,
  SpecialOffersGrid,
  CategoryBannerTiles,
} from '@/components/home/EditorialSections';
import BranchesSection from '@/components/home/BranchesSection';
import StorefrontBanner from '@/components/home/StorefrontBanner';
import LookbookGrid from '@/components/home/LookbookGrid';

export default function HomePage() {
  return (
    <div>
      <CinematicIntro />
      <HeroSlider />
      <PromoTiles />
      <NewProductsGrid />
      <SpecialOffersGrid />
      <CategoryBannerTiles />
      <BranchesSection />
      <StorefrontBanner />
      <LookbookGrid />
    </div>
  );
}
