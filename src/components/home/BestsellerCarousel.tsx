import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    image: '/photos/bestseller-slide-1.jpeg',
    title: 'Indigo Bloom Co-ord',
    subtitle: 'Front look with handcrafted floral detailing.',
  },
  {
    image: '/photos/bestseller-slide-2.jpeg',
    title: 'Forest Story Kurta',
    subtitle: 'Heritage print with tassel finish and rich motifs.',
  },
  {
    image: '/photos/bestseller-slide-3.jpeg',
    title: 'Olive Linen Set',
    subtitle: 'Soft silhouette with delicate embroidery edges.',
  },
  {
    image: '/photos/bestseller-slide-4.jpeg',
    title: 'Violet A-Line Dress',
    subtitle: 'Statement floral applique in an elegant drape.',
  },
];

export default function BestsellerCarousel() {
  const showcaseRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!showcaseRef.current || !trackRef.current || slides.length < 2) return;

    const context = gsap.context(() => {
      const getSlideDistance = () => {
        if (!trackRef.current) return 0;
        return trackRef.current.scrollWidth - window.innerWidth;
      };

      gsap.to(trackRef.current, {
        x: () => -getSlideDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: showcaseRef.current,
          start: 'top top',
          end: () => `+=${getSlideDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: 1 / (slides.length - 1),
        },
      });
    }, showcaseRef);

    return () => context.revert();
  }, []);

  return (
    <>
      <section className="bestseller-heading-block">
        <div className="page-container">
          <div className="section-header bestseller-scroll-heading">
            <span className="section-eyebrow">Community Favourites</span>
            <h2 className="section-title">Bestsellers</h2>
          </div>
        </div>
      </section>

      <section className="bestseller-scroll-showcase" ref={showcaseRef}>
        <div className="bestseller-scroll-showcase__track" ref={trackRef} style={{ width: `${slides.length * 100}vw` }}>
          {slides.map((slide, index) => (
            <article key={slide.image} className="bestseller-scroll-showcase__slide">
              <img src={slide.image} alt={slide.title} loading={index === 0 ? 'eager' : 'lazy'} />

              <div className="bestseller-scroll-showcase__overlay">
                <h3 className="bestseller-scroll-showcase__name">{slide.title}</h3>
                <p className="bestseller-scroll-showcase__subtitle">{slide.subtitle}</p>
              </div>

              <div className="bestseller-scroll-showcase__counter">
                {(index + 1).toString().padStart(2, '0')} / {slides.length.toString().padStart(2, '0')}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
