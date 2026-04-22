import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { heroSlides } from '../../data/dummyData';

export default function HeroCarousel() {
  return (
    <section className="hero-section hero-carousel">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="w-full"
      >
        {heroSlides.map(slide => (
          <SwiperSlide key={slide.id}>
            <div className="hero-slide">
              {/* Background image */}
              <img
                src={slide.image}
                alt={slide.campaign}
                loading="eager"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: slide.align === 'center'
                    ? 'linear-gradient(to top, rgba(44,44,44,0.7) 0%, rgba(44,44,44,0.2) 60%, transparent 100%)'
                    : 'linear-gradient(to right, rgba(44,44,44,0.65) 0%, rgba(44,44,44,0.2) 55%, transparent 100%)',
                }}
              />
              {/* Text Content */}
              <div className="hero-overlay">
                <span className="hero-eyebrow">Label Indeza</span>
                <h1 className="hero-title">{slide.campaign}</h1>
                <p className="hero-subtext">{slide.tagline}</p>
                <button className="hero-cta">{slide.cta}</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
