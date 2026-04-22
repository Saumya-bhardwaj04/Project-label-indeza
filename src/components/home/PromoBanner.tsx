export default function PromoBanner() {
  return (
    <section className="promo-banner-section">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=85"
        alt="Summer In Full Bloom"
        loading="lazy"
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(107,39,55,0.7) 0%, rgba(107,39,55,0.3) 60%, transparent 100%)' }}
      />
      {/* Content */}
      <div className="promo-overlay">
        <span className="font-italiana text-[11px] tracking-[0.3em] uppercase text-white/70 mb-3">
          The Resort Edit
        </span>
        <h2 className="font-playfair text-3xl md:text-5xl font-semibold text-white leading-tight mb-4 max-w-lg">
          Summer In Full Bloom
        </h2>
        <p className="font-dmsans text-white/80 text-sm mb-6 max-w-sm">
          Effortless silhouettes for every sunrise and sundowner.
        </p>
        <button
          className="promo-cta"
        >
          Shop Resort Wear
        </button>
      </div>
    </section>
  );
}
