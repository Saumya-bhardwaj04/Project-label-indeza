import { Link } from 'react-router-dom';
import { occasionTiles } from '../../data/dummyData';

export default function ShopByOccasion() {
  return (
    <section>
      <div className="page-container">
        <div className="section-header">
          <span className="section-eyebrow">Dress for the moment</span>
          <h2 className="section-title">Shop By Occasion</h2>
        </div>

        {/* Tiles grid */}
        <div className="occasion-grid">
          {occasionTiles.map(tile => (
            <Link
              key={tile.slug}
              to={`/shop/occasion/${tile.slug}`}
              className="occasion-card"
            >
              <img
                src={tile.image}
                alt={tile.label}
                loading="lazy"
              />
              <div className="occasion-card-label">{tile.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
