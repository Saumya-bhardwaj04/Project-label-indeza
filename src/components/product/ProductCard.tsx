import { Link } from 'react-router-dom';
import type { Product } from '../../data/dummyData';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { openCartDrawer } from '../../store/cartSlice';
import { toggleWishlist } from '../../store/wishlistSlice';

interface Props {
  product: Product;
  variant?: 'default' | 'new-in';
}

export default function ProductCard({ product, variant = 'default' }: Props) {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector(state => state.wishlist.items);
  const isWished = wishlistItems.some(i => i.id === product.id);
  const isNewIn = variant === 'new-in';
  const defaultSize = product.sizes[0] ?? 'M';
  const defaultColor = product.colors[0] ?? '#FAF7F2';

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const badgeLabel: Record<string, string> = {
    new: 'New', sale: `${discount}% Off`, bestseller: 'Bestseller',
  };

  const handleAddToBag = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    dispatch(openCartDrawer({
      product,
      size: defaultSize,
      color: defaultColor,
      quantity: 1,
    }));
  };

  return (
    <div className={`product-card block ${isNewIn ? 'product-card-newin' : ''}`}>
      <div className="product-card-image-wrapper group mb-3">
        <Link to={`/product/${product.id}`} className="absolute inset-0 block">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 img-primary"
            loading="lazy"
          />
          <img
            src={product.image2}
            alt={product.name}
            className="absolute inset-0 img-secondary opacity-0"
            loading="lazy"
          />
        </Link>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 text-[11px] leading-none font-dmsans font-semibold rounded-full bg-burgundy/95 text-white z-10 shadow-sm border border-white/15 backdrop-blur">
            {badgeLabel[product.badge]}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={(e) => { e.preventDefault(); dispatch(toggleWishlist(product)); }}
          className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-rose transition-colors z-10"
        >
          <iconify-icon 
            icon="lucide:heart" 
            class={`text-lg ${isWished ? 'text-sale fill-current' : 'text-dark'}`}
            style={isWished ? { color: 'var(--color-sale)', fill: 'currentColor' } : {}}
          ></iconify-icon>
        </button>

        {/* Quick Add overlay */}
        {!isNewIn && (
          <button
            type="button"
            onClick={handleAddToBag}
            className="quick-add absolute bottom-0 left-0 right-0 bg-cta text-white text-center py-3 font-medium font-dmsans text-sm transition-transform duration-300 translate-y-full group-hover:translate-y-0"
          >
            Add to Bag
          </button>
        )}
      </div>

      {/* ── PRODUCT INFO ── */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="product-card-info">
          <div className="product-card-title">{product.name}</div>
          <div className="product-card-price">
            ₹{product.price.toLocaleString('en-IN')}
            <del>₹{product.mrp.toLocaleString('en-IN')}</del>
          </div>
          {isNewIn && (
            <div className="product-card-colors mt-3 mb-3">
              {product.colors.slice(0, 2).map((color, idx) => (
                <span key={`${product.id}-${idx}`} className="product-card-color-dot" style={{ backgroundColor: color }} />
              ))}
            </div>
          )}
        </div>
      </Link>

      {isNewIn && (
        <button className="product-card-cta" type="button" onClick={handleAddToBag}>
          Add to Bag
        </button>
      )}
    </div>
  );
}
