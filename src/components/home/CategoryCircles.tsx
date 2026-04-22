import { Link } from 'react-router-dom';
import { categories } from '../../data/dummyData';

export default function CategoryCircles() {
  return (
    <>
      <hr style={{ border: 'none', borderTop: '1px solid #E8D5C4', margin: '0' }} />
      <div style={{ padding: '16px 0 12px 0', margin: 0, backgroundColor: 'var(--color-cream)' }}>
        <div className="category-circles-row category-circles-row--home">
          {categories.map(cat => (
            <Link key={cat.slug} to={`/shop/${cat.slug}`} style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '8px',
              flexShrink: 0, textDecoration: 'none',
            }}>
              <img src={cat.image} alt={cat.label} loading="lazy" style={{
                width: '96px', height: '96px',
                borderRadius: '50%', objectFit: 'cover',
                objectPosition: 'center top',
                border: '3px solid #E9B9CC',
                boxShadow: '0 0 0 2px #F6DDE7',
              }} />
              <span style={{
                fontSize: '12px', color: '#1A1A1A',
                textAlign: 'center', letterSpacing: '0.03em',
                fontFamily: 'var(--font-dmsans)',
              }}>
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}