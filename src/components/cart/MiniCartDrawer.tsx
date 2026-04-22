import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { addItem, closeCartDrawer } from '../../store/cartSlice';

export default function MiniCartDrawer() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isDrawerOpen, lastAddedItem, drawerItem } = useAppSelector(state => state.cart);

  const [showToast, setShowToast] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!drawerItem) return;
    setSelectedSize(drawerItem.size);
    setSelectedColor(drawerItem.color);
    setQty(1);
  }, [drawerItem]);

  useEffect(() => {
    if (!isDrawerOpen || !lastAddedItem) return;
    setShowToast(true);
    const timer = window.setTimeout(() => setShowToast(false), 2200);
    return () => window.clearTimeout(timer);
  }, [isDrawerOpen, lastAddedItem]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isDrawerOpen]);

  if (!drawerItem) return null;

  const product = drawerItem.product;

  const handleClose = () => dispatch(closeCartDrawer());

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size.');
      return;
    }
    dispatch(addItem({
      product,
      size: selectedSize,
      color: selectedColor || product.colors[0],
      quantity: qty,
    }));
  };

  return (
    <div className={`fixed inset-0 z-[1400] ${isDrawerOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-black/25 transition-opacity duration-300 ease-out ${isDrawerOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={handleClose}
      />

      <aside
        className={`absolute right-0 top-0 bottom-0 w-full max-w-[380px] transition-transform duration-300 ease-out ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-full m-3 rounded-sm bg-[#f7f7f7] shadow-[-10px_0_28px_rgba(0,0,0,0.16)] flex flex-col">
          <div className="h-12 px-5 border-b border-dark/12 flex items-center justify-between">
            <h2 className="font-dmsans text-lg text-dark">Choose options</h2>
            <button type="button" onClick={handleClose} className="text-dark/70 hover:text-dark">
              <iconify-icon icon="lucide:x" class="text-base"></iconify-icon>
            </button>
          </div>

          <div className={`mx-0 overflow-hidden transition-all duration-300 ease-out ${showToast ? 'max-h-10 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="h-10 px-4 bg-[#111111] text-white flex items-center justify-between text-[11px] font-dmsans">
              <span className="inline-flex items-center gap-2">
                <iconify-icon icon="lucide:check-circle-2" class="text-sm"></iconify-icon>
                Item added to your cart!
              </span>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  navigate('/cart');
                }}
                className="underline underline-offset-2"
              >
                View cart
              </button>
            </div>
          </div>

          <div className="drawer-body px-5 pt-6 pb-5 overflow-y-auto">
            <div className="drawer-content-shell">
              <div className="drawer-product-summary drawer-equal-gap flex gap-4">
              <img
                src={product.image}
                alt={product.name}
                className="drawer-product-image w-[110px] h-[156px] object-cover"
              />
              <div className="drawer-product-meta flex-1 min-w-0 pt-1">
                <p className="font-dmsans text-[12px] uppercase tracking-[0.13em] text-dark/80 mb-1">LABEL-INDEZA</p>
                <p className="font-dmsans text-[17px] text-dark leading-[1.35] line-clamp-2 mb-1.5">{product.name}</p>
                <p className="font-dmsans text-[24px] text-burgundy leading-none">
                  Rs. {product.price.toLocaleString('en-IN')}
                  <span className="ml-2 text-dark/45 line-through text-[13px]">Rs. {product.mrp.toLocaleString('en-IN')}</span>
                </p>
              </div>
              </div>

              <div className="mt-6 text-[14px] font-dmsans text-dark">
                Color: <span className="font-medium">{selectedColor}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <button
                    key={`${product.id}-drawer-color-${color}`}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select color ${color}`}
                    className={`w-10 h-10 rounded-full border-2 ${selectedColor === color ? 'border-dark' : 'border-transparent'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <div className="mt-5 text-[14px] font-dmsans text-dark">
                Size: <span className="font-medium">{selectedSize}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={`${product.id}-drawer-size-${size}`}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] h-10 px-3 text-[14px] font-dmsans border transition-colors ${selectedSize === size ? 'bg-rose/35 border-dark/50 text-dark' : 'bg-white border-dark/15 text-dark/85 hover:border-dark/30'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <div className="mt-auto">
                <span className="text-[14px] font-dmsans text-dark">Quantity:</span>
                <div className="mt-2 inline-flex items-center bg-white border border-dark/15 rounded-sm overflow-hidden">
                  <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="w-11 h-10 text-xl text-dark/70 hover:text-dark">-</button>
                  <span className="w-10 text-center text-base font-dmsans">{qty}</span>
                  <button type="button" onClick={() => setQty(qty + 1)} className="w-11 h-10 text-xl text-dark/70 hover:text-dark">+</button>
                </div>
              </div>

              <div className="drawer-action-block drawer-equal-gap">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full h-11 bg-[#171717] text-white text-xs tracking-[0.14em] uppercase font-dmsans font-semibold hover:bg-black transition-colors"
                >
                  Add To Cart
                </button>
                <Link
                  to={`/product/${product.id}`}
                  onClick={handleClose}
                  className="mt-4 block text-center text-sm font-dmsans text-dark/70 underline underline-offset-2 hover:text-dark"
                >
                  View details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
