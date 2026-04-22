import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { dummyProducts } from '../../data/dummyData';
import ProductCard from '../product/ProductCard';

export default function NewArrivals() {
  const products = dummyProducts.slice(0, 6);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollStrip = (direction: 'prev' | 'next') => {
    if (!stripRef.current) return;
    const amount = Math.max(stripRef.current.clientWidth * 0.9, 360);
    stripRef.current.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const syncScrollState = () => {
      setCanScrollPrev(strip.scrollLeft > 4);
      const maxScrollLeft = strip.scrollWidth - strip.clientWidth;
      setCanScrollNext(strip.scrollLeft < maxScrollLeft - 4);
    };

    syncScrollState();
    strip.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState);

    return () => {
      strip.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
    };
  }, []);

  return (
    <section className="new-arrivals-section">
      <div className="page-container">
        <div className="section-header">
          <span className="section-eyebrow">NEW IN</span>
          <h2 className="section-title">New Arrivals</h2>
          <Link
            to="/shop/new-in"
            className="section-viewall hidden md:inline-block"
          >
            View All →
          </Link>
        </div>

        {/* Product strip */}
        <div className="new-in-strip-wrap">
          {canScrollPrev && (
            <button
              type="button"
              className="new-in-nav new-in-nav-prev"
              onClick={() => scrollStrip('prev')}
              aria-label="Previous products"
            >
              <iconify-icon icon="lucide:arrow-left" class="text-xl"></iconify-icon>
            </button>
          )}

          <div className="new-in-strip" ref={stripRef}>
            {products.map(p => (
              <ProductCard key={p.id} product={p} variant="new-in" />
            ))}
          </div>

          {canScrollNext && (
            <button
              type="button"
              className="new-in-nav new-in-nav-next"
              onClick={() => scrollStrip('next')}
              aria-label="Next products"
            >
              <iconify-icon icon="lucide:arrow-right" class="text-xl"></iconify-icon>
            </button>
          )}
        </div>

        {/* Mobile View All */}
        <div className="flex justify-center mt-8 md:hidden">
          <Link
            to="/shop/new-in"
            className="px-8 py-3 border border-cta text-cta text-sm font-dmsans font-semibold tracking-wider rounded-sm transition-all hover:bg-cta hover:text-white"
          >
            View All New Arrivals
          </Link>
        </div>
      </div>
    </section>
  );
}
