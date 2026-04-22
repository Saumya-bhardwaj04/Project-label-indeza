import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { dummyProducts } from '../data/dummyData';
import ProductCard from '../components/product/ProductCard';
import 'swiper/css';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { addItem } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';

const RECENTLY_VIEWED_KEY = 'label-indeza:recently-viewed';
const MAX_RECENTLY_VIEWED = 8;

function safeParseStringArray(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string');
  } catch {
    return [];
  }
}

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector(state => state.wishlist.items);

  const product = dummyProducts.find((p) => p.id === id) || dummyProducts[0];
  const isWished = wishlistItems.some((i) => i.id === product.id);

  const images = [product.image, product.image2, product.image, product.image2];
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] ?? '');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>('desc');
  const [pincode, setPincode] = useState('');

  const mainImage = images[activeImageIndex] ?? images[0];
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  useEffect(() => {
    const prev = safeParseStringArray(localStorage.getItem(RECENTLY_VIEWED_KEY));
    const next = [product.id, ...prev.filter((x) => x !== product.id)].slice(0, MAX_RECENTLY_VIEWED);
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
  }, [product.id]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [product.id]);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedSize(product.sizes[0] ?? '');
    setSelectedColor(product.colors[0]);
    setQty(1);
    setPincode('');
    setOpenAccordion('desc');
  }, [product.id, product.colors, product.sizes]);

  const recentlyViewed = useMemo(() => {
    const ids = safeParseStringArray(localStorage.getItem(RECENTLY_VIEWED_KEY));
    return ids
      .filter((x) => x !== product.id)
      .map((pid) => dummyProducts.find((p) => p.id === pid))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 4);
  }, [product.id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    dispatch(addItem({ product, size: selectedSize, color: selectedColor, quantity: qty }));
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  const accordionItems = [
    {
      id: 'desc',
      title: 'Product Description',
      content:
        'Crafted from premium fabric, this piece features intricate detailing and a silhouette designed to flatter. Perfect for day-to-night transitions, it embodies the Label Indeza ethos of effortless elegance.',
    },
    {
      id: 'care',
      title: 'Fabric & Care',
      content:
        '100% Premium Blended Cotton. Hand wash cold separately. Do not bleach. Line dry in shade. Warm iron if needed.',
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      content:
        'Free standard shipping on orders over ₹999. Delivery typically takes 3-5 business days. We accept returns within 7 days of delivery.',
    },
  ];

  const reviewItems = [
    {
      name: 'Priya S.',
      date: 'Oct 12, 2024',
      text: 'Absolutely love the fit and the fabric is incredibly soft. Received so many compliments!',
    },
    {
      name: 'Ananya M.',
      date: 'Sep 28, 2024',
      text: 'The color is exactly as shown in the pictures. Very elegant design.',
    },
    {
      name: 'Neha R.',
      date: 'Sep 15, 2024',
      text: 'Beautiful piece but runs slightly large. I suggest sizing down.',
    },
  ];

  const ProductStrip = ({
    products,
    title,
    showTitle = true,
  }: {
    products: typeof dummyProducts;
    title: string;
    showTitle?: boolean;
  }) => {
    const stripRef = useRef<HTMLDivElement | null>(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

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
    }, [products]);

    const scrollStrip = (direction: 'prev' | 'next') => {
      if (!stripRef.current) return;
      const amount = Math.max(stripRef.current.clientWidth * 0.9, 360);
      stripRef.current.scrollBy({
        left: direction === 'next' ? amount : -amount,
        behavior: 'smooth',
      });
    };

    return (
      <section className="product-detail-strip-section">
        {showTitle && (
          <div className="section-header justify-center">
            <h2 className="section-title">{title}</h2>
          </div>
        )}

        <div className="new-in-strip-wrap">
          {canScrollPrev && (
            <button
              type="button"
              className="new-in-nav new-in-nav-prev"
              onClick={() => scrollStrip('prev')}
              aria-label={`Previous ${title}`}
            >
              <iconify-icon icon="lucide:arrow-left" class="text-xl"></iconify-icon>
            </button>
          )}

          <div className="new-in-strip product-detail-product-strip" ref={stripRef}>
            {products.map((p) => (
              <ProductCard key={`${title}-${p.id}`} product={p} variant="new-in" />
            ))}
          </div>

          {canScrollNext && (
            <button
              type="button"
              className="new-in-nav new-in-nav-next"
              onClick={() => scrollStrip('next')}
              aria-label={`Next ${title}`}
            >
              <iconify-icon icon="lucide:arrow-right" class="text-xl"></iconify-icon>
            </button>
          )}
        </div>
      </section>
    );
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#faf7f2_0%,#f6efe8_100%)] pt-6 pb-24">
      <div className="product-detail-page">
        <nav className="flex items-center text-xs font-dmsans text-dark/60 mb-8 md:mb-10 overflow-x-auto whitespace-nowrap pb-1">
          <Link to="/" className="hover:text-dark transition-colors">Home</Link>
          <iconify-icon icon="lucide:chevron-right" class="mx-2"></iconify-icon>
          <Link to={`/shop/${product.category.toLowerCase()}`} className="hover:text-dark transition-colors">
            {product.category}
          </Link>
          <iconify-icon icon="lucide:chevron-right" class="mx-2"></iconify-icon>
          <span className="text-dark font-medium truncate">{product.name}</span>
        </nav>

        <div className="product-detail-hero flex flex-col md:flex-row items-start gap-10 lg:gap-14 mb-20">
          {/* ── Gallery ── */}
          <div className="product-detail-gallery md:w-1/2 flex flex-col-reverse md:flex-row gap-4 lg:gap-5">
            <div className="flex md:flex-col gap-3 overflow-x-auto md:w-24 flex-none scrollbar-hide">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  onClick={() => setActiveImageIndex(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`w-20 h-24 md:w-full md:h-28 flex-none overflow-hidden rounded-2xl border bg-white/85 shadow-sm transition-all duration-300 ${
                    activeImageIndex === i
                      ? 'border-burgundy shadow-[0_14px_34px_rgba(107,39,55,0.16)]'
                      : 'border-rose/30 hover:border-burgundy/45'
                  }`}
                >
                  <img src={img} alt={`Thumb ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="relative flex-1 aspect-[3/4] overflow-hidden rounded-[28px] border border-white/80 bg-[#F0EBE0] shadow-[0_28px_70px_rgba(107,39,55,0.14)] group">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 origin-center cursor-crosshair"
              />
              {product.badge && (
                <span className="absolute top-5 left-5 px-3 py-1.5 text-[11px] font-dmsans font-semibold text-white uppercase tracking-[0.18em] rounded-full bg-burgundy shadow-lg">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* ── Summary — no card wrapper, free-flowing ── */}
          <div className="product-detail-summary md:w-1/2 flex flex-col pt-2 md:pt-0 md:sticky md:top-[calc(var(--header-offset)+20px)]">

            <span className="block text-[11px] font-dmsans text-dark/55 uppercase tracking-[0.28em] mb-3">
              Label Indeza
            </span>

            <h1 className="font-playfair text-3xl md:text-[3.2rem] font-semibold text-dark mb-4 leading-[0.94] tracking-tight">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-4">
              <div className="flex text-cta text-base">
                {[...Array(5)].map((_, i) => (
                  <iconify-icon key={i} icon="lucide:star" class={i < 4 ? 'fill-current' : ''}></iconify-icon>
                ))}
              </div>
              <span className="text-sm font-dmsans text-dark font-medium">4.5</span>
              <a
                href="#reviews"
                className="text-sm font-dmsans text-dark/60 underline underline-offset-4 hover:text-dark ml-1"
              >
                128 reviews
              </a>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 mb-7 pb-7 border-b border-rose/30">
              <span className="text-[2rem] md:text-[2.15rem] leading-none font-dmsans font-semibold text-cta">
                ₹{product.price.toLocaleString()}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-lg font-dmsans text-dark/45 line-through">
                    ₹{product.mrp.toLocaleString()}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-rose/80 text-[12px] font-dmsans font-semibold text-burgundy uppercase tracking-[0.12em]">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <div className="mb-7">
              <h3 className="text-sm font-dmsans font-medium text-dark mb-3">
                Color: <span className="text-dark/60 font-normal">Select</span>
              </h3>
              <div className="flex gap-3">
                {product.colors.map((col) => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    aria-label={`Select color ${col}`}
                    className={`w-11 h-11 rounded-full ring-2 ring-offset-2 ring-offset-white transition-all ${
                      selectedColor === col ? 'ring-cta scale-105' : 'ring-transparent hover:ring-rose'
                    }`}
                    style={{ backgroundColor: col, border: '1px solid #ddd' }}
                  />
                ))}
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between gap-4 mb-3">
                <h3 className="text-sm font-dmsans font-medium text-dark">
                  Size: <span className="text-dark/60 font-normal">{selectedSize || 'Select'}</span>
                </h3>
                <button className="text-sm font-dmsans text-cta underline underline-offset-4 hover:opacity-70">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-14 h-12 px-4 border rounded-xl flex items-center justify-center text-sm font-dmsans transition-all ${
                      selectedSize === sz ? 'bg-cta text-white border-cta shadow-md' : 'bg-white/60 text-dark border-rose/60 hover:border-cta'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-stretch gap-3 mb-6">
              <div className="flex items-center border border-rose/45 rounded-2xl bg-white/60 min-w-[102px]">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-11 h-12 text-dark/60 hover:text-dark transition-colors flex items-center justify-center"
                >
                  <iconify-icon icon="lucide:minus" class="text-lg"></iconify-icon>
                </button>
                <span className="w-9 text-center font-dmsans text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-11 h-12 text-dark/60 hover:text-dark transition-colors flex items-center justify-center"
                >
                  <iconify-icon icon="lucide:plus" class="text-lg"></iconify-icon>
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className="h-12 flex-1 min-w-0 bg-cta text-white font-dmsans font-semibold text-sm tracking-[0.22em] uppercase rounded-2xl hover:bg-burgundy transition-all"
              >
                Add to Bag
              </motion.button>

              <button
                onClick={handleWishlist}
                aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-12 h-12 border border-rose/45 rounded-2xl flex items-center justify-center bg-white/60 hover:bg-cream transition-colors flex-none"
              >
                <iconify-icon icon="lucide:heart" class={`text-2xl ${isWished ? 'text-sale fill-current' : 'text-dark'}`}></iconify-icon>
              </button>
            </div>

            <div className="bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(250,247,242,0.92)_100%)] p-4 md:p-5 border border-rose/35 rounded-[22px] mb-7">
              <div className="flex items-center gap-3 mb-4 border-b border-rose/20 pb-4">
                <div className="w-9 h-9 rounded-full bg-rose/45 text-cta flex items-center justify-center flex-none">
                  <iconify-icon icon="lucide:map-pin" class="text-lg"></iconify-icon>
                </div>
                <div className="flex flex-1 items-center border border-rose/30 rounded-xl overflow-hidden bg-white min-w-0">
                  <input
                    type="text"
                    placeholder="Enter Delivery Pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="flex-1 min-w-0 px-4 py-2.5 text-sm font-dmsans outline-none bg-transparent"
                  />
                  <button className="px-4 py-2.5 bg-cream text-cta text-sm font-dmsans font-semibold border-l border-rose/25 hover:bg-rose/50 transition-colors">
                    Check
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm font-dmsans text-dark/70">
                <div className="w-9 h-9 rounded-full bg-white text-cta flex items-center justify-center border border-rose/20 flex-none">
                  <iconify-icon icon="lucide:shield" class="text-lg"></iconify-icon>
                </div>
                <span>Easy 7-day returns & exchanges</span>
              </div>
            </div>

            <div className="border-t border-rose/30 pt-1">
              {accordionItems.map((item) => (
                <div key={item.id} className="border-b border-rose/30">
                  <button
                    onClick={() => setOpenAccordion(openAccordion === item.id ? '' : item.id)}
                    className="w-full flex items-center justify-between py-3.5 font-dmsans font-medium text-dark text-left"
                  >
                    <span>{item.title}</span>
                    <iconify-icon
                      icon="lucide:chevron-down"
                      class={`text-lg transition-transform duration-300 ${openAccordion === item.id ? 'rotate-180' : ''}`}
                    ></iconify-icon>
                  </button>
                  <AnimatePresence>
                    {openAccordion === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-3 text-sm font-dmsans text-dark/70 leading-7 max-w-[62ch]">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

          </div>
        </div>

        <ProductStrip title="You May Also Like" products={dummyProducts.slice(0, 6)} />

        <section id="reviews" className="product-detail-reviews-section">
          <h2 className="font-playfair text-2xl md:text-3xl font-semibold text-dark mb-6 text-center tracking-tight">
            Customer Reviews
          </h2>
          <div className="bg-white/88 p-8 md:p-10 lg:p-12 border border-white/85 rounded-[28px] shadow-[0_24px_60px_rgba(107,39,55,0.09)] backdrop-blur-sm">
          <div className="flex flex-col md:flex-row gap-10 md:gap-12">
            <div className="md:w-1/3 text-center md:border-r border-rose/35 md:pr-12 flex flex-col items-center justify-center">
              <h3 className="text-6xl font-playfair font-semibold text-dark mb-2">4.5</h3>
              <div className="flex text-cta mb-2">
                {[...Array(5)].map((_, i) => (
                  <iconify-icon key={i} icon="lucide:star" class={i < 4 ? 'fill-current' : ''}></iconify-icon>
                ))}
              </div>
              <p className="font-dmsans text-sm text-dark/60">Based on 128 reviews</p>
            </div>

            <div className="md:w-2/3 flex flex-col gap-6">
              {reviewItems.map((r, i) => (
                <div key={i} className="border-b border-rose/25 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-rose text-cta flex items-center justify-center font-playfair font-semibold text-sm">
                        {r.name.charAt(0)}
                      </div>
                      <span className="font-dmsans font-medium text-dark">{r.name}</span>
                    </div>
                    <span className="text-xs font-dmsans text-dark/60">{r.date}</span>
                  </div>
                  <div className="flex text-cta mb-2 scale-75 origin-left">
                    {[...Array(5)].map((_, starIndex) => (
                      <iconify-icon key={starIndex} icon="lucide:star" class="fill-current"></iconify-icon>
                    ))}
                  </div>
                  <p className="font-dmsans text-sm text-dark/70 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
          </div>
        </section>

        <ProductStrip title="Related On" products={dummyProducts.slice(0, 8)} />

        <section className="mt-20">
          <h2 className="font-playfair text-2xl md:text-3xl font-semibold text-dark mb-8 text-center tracking-tight">
            Recently viewed
          </h2>
          {recentlyViewed.length === 0 ? (
            <div className="text-center text-sm font-dmsans text-dark/60 rounded-2xl border border-dashed border-rose/50 bg-white/50 px-6 py-10">
              Browse more styles to see your recently viewed items here.
            </div>
          ) : (
            <div className="mt-2">
              <ProductStrip title="Recently viewed" products={recentlyViewed} showTitle={false} />
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
