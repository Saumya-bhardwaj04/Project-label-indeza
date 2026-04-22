import CategoryCircles from '../components/home/CategoryCircles';
import HeroCarousel from '../components/home/HeroCarousel';
import NewArrivals from '../components/home/NewArrivals';
import PromoBanner from '../components/home/PromoBanner';
import BestsellerCarousel from '../components/home/BestsellerCarousel';
import ShopByOccasion from '../components/home/ShopByOccasion';
import UGCStrip from '../components/home/UGCStrip';
import OfflineStore from '../components/home/OfflineStore';


export default function Home() {
  return (
    <main>
      {/* 1. Category Circles below hero */}
      <CategoryCircles />

      {/* 2. Hero first — matches pankh.com layout */}
      <HeroCarousel />

      {/* 3. New Arrivals */}
      <NewArrivals />

      {/* 4. Promo Banner */}
      <PromoBanner />

      {/* 5. Bestsellers */}
      <BestsellerCarousel />

      {/* 6. Shop By Occasion */}
      <ShopByOccasion />

      <OfflineStore />

      {/* 7. UGC Strip */}
      <UGCStrip />
    </main>
  );
}