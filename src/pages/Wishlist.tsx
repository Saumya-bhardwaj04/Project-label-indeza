import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { addItem } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';

export default function Wishlist() {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector(state => state.wishlist.items);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const wishlistUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/wishlist`;
  }, []);

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      await navigator.share({
        title: 'My Wishlist - Label Indeza',
        text: 'Check out my wishlist.',
        url: wishlistUrl,
      });
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(wishlistUrl);
      alert('Wishlist link copied.');
    }
  };

  const handleAddToCart = (productId: string) => {
    const product = wishlistItems.find(item => item.id === productId);
    if (!product) return;
    const pickedSize = selectedSizes[productId];
    if (!pickedSize) {
      alert('Please select size.');
      return;
    }

    dispatch(addItem({
      product,
      size: pickedSize,
      color: product.colors[0] ?? '#FAF7F2',
      quantity: 1,
    }));
  };

  return (
    <main className="min-h-screen bg-cream pt-8 pb-20">
      <div className="page-container">
        <section className="wishlist-page mx-auto max-w-[1120px]">
          <header className="text-center">
            <h1 className="font-playfair text-[42px] leading-none text-dark">Wishlist</h1>
            <p className="mt-4 text-sm text-dark/75 font-dmsans">
              To save your wishlist please <Link to="/account" className="underline underline-offset-2">login</Link> or <Link to="/account" className="underline underline-offset-2">sign up</Link>.
            </p>
            <button
              type="button"
              onClick={handleShare}
              className="mt-5 inline-flex items-center gap-2 text-[12px] tracking-[0.08em] uppercase text-dark/80 hover:text-dark"
            >
              <iconify-icon icon="lucide:upload" class="text-sm"></iconify-icon>
              Share wishlist
            </button>
          </header>

          {wishlistItems.length === 0 ? (
            <div className="mt-14 text-center">
              <p className="text-base font-dmsans text-dark/70 mb-5">Your wishlist is empty</p>
              <Link
                to="/shop/all"
                className="inline-flex items-center justify-center px-8 py-3 bg-rose/85 text-white font-dmsans text-sm tracking-[0.04em] hover:bg-cta transition-colors"
              >
                Discover more
              </Link>
            </div>
          ) : (
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-16">
              {wishlistItems.map(product => (
                <article key={product.id} className="w-full max-w-[300px]">
                  <div className="relative overflow-hidden">
                    <Link to={`/product/${product.id}`} className="block">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full aspect-[3/4] object-cover"
                        loading="lazy"
                      />
                    </Link>

                    <button
                      type="button"
                      aria-label="Remove from wishlist"
                      onClick={() => dispatch(toggleWishlist(product))}
                      className="absolute top-3 right-3 text-dark/80 hover:text-dark"
                    >
                      <iconify-icon icon="lucide:x" class="text-xl"></iconify-icon>
                    </button>
                  </div>

                  <div className="pt-3 text-center">
                    <Link to={`/product/${product.id}`} className="font-dmsans text-[23px] leading-tight text-dark hover:text-cta">
                      {product.name}
                    </Link>

                    <div className="mt-3 font-dmsans text-[14px] text-burgundy">
                      Rs. {product.price.toLocaleString('en-IN')}
                      <span className="ml-2 text-dark/50 line-through">Rs. {product.mrp.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="mt-4">
                      <select
                        value={selectedSizes[product.id] ?? ''}
                        onChange={(e) => setSelectedSizes(prev => ({ ...prev, [product.id]: e.target.value }))}
                        className="w-full h-11 px-3 bg-transparent border border-dark/60 text-sm font-dmsans text-dark outline-none"
                      >
                        <option value="">Select Size</option>
                        {product.sizes.map(size => (
                          <option key={`${product.id}-${size}`} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product.id)}
                      className="mt-4 w-full h-11 bg-rose/85 text-dark text-xs tracking-[0.18em] uppercase font-dmsans font-semibold hover:bg-cta hover:text-white transition-colors"
                    >
                      Select Size
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
