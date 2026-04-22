import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { removeItem, updateQty, applyCoupon } from '../store/cartSlice';

export default function Cart() {
  const dispatch = useAppDispatch();
  const { items, couponDiscount } = useAppSelector(state => state.cart);
  const [couponCode, setCouponCode] = useState('');

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 999 ? 0 : (items.length > 0 ? 99 : 0);
  const total = subtotal - couponDiscount + shipping;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'INDEZA10') {
      const discount = Math.round(subtotal * 0.1);
      dispatch(applyCoupon(discount));
      alert('Coupon Applied Successfully!');
    } else {
      alert('Invalid Coupon Code');
    }
  };

  if (items.length === 0) {
    return (
      <main className="min-h-[70vh] bg-cream flex flex-col items-center justify-center p-4">
        <div className="w-24 h-24 bg-rose/20 rounded-full flex items-center justify-center mb-6">
          <iconify-icon icon="lucide:shopping-bag" class="text-5xl text-cta"></iconify-icon>
        </div>
        <h1 className="font-playfair text-3xl text-dark font-semibold mb-3 tracking-tight">Your Bag is Empty</h1>
        <p className="font-dmsans text-dark/60 mb-8 text-center max-w-md">
          Looks like you haven&apos;t added anything to your bag yet. Discover our latest collection and find your new favorites.
        </p>
        <Link
          to="/shop/all"
          className="px-8 py-3 bg-cta text-white font-dmsans font-medium text-sm tracking-widest uppercase rounded-sm hover:bg-burgundy transition-colors"
        >
          Start Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream pt-8 pb-20">
      <div className="page-container">
        <h1 className="font-playfair text-3xl md:text-5xl font-semibold text-dark mb-8 tracking-tight">
          Shopping Bag <span className="text-dark/60 text-xl font-normal font-dmsans tracking-normal">({items.length} items)</span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-2/3">
            <div className="overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 text-xs font-dmsans font-semibold text-dark/60 uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
                <div className="col-span-1"></div>
              </div>

              <div className="divide-y divide-rose/20">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size}-${item.color}`} className="p-4 md:p-6 flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-6 items-center">
                    <div className="w-full md:col-span-6 flex gap-4">
                      <Link to={`/product/${item.product.id}`} className="w-24 h-32 flex-none bg-cream overflow-hidden">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex flex-col justify-center">
                        <span className="text-xs font-dmsans text-dark/60 uppercase tracking-wider mb-1">Label Indeza</span>
                        <Link to={`/product/${item.product.id}`} className="font-playfair text-lg font-semibold text-dark mb-1 line-clamp-1">
                          {item.product.name}
                        </Link>
                        <div className="text-sm font-dmsans text-dark/70 mb-2">
                          Size: {item.size} | Color: <span className="inline-block w-3 h-3 rounded-full border border-dark/20 ml-1 align-middle" style={{ backgroundColor: item.color }} />
                        </div>
                        <div className="text-sm font-dmsans font-medium text-cta md:hidden">
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:col-span-3 flex justify-between md:justify-center items-center">
                      <span className="md:hidden text-sm font-dmsans text-dark/60">Quantity</span>
                      <div className="flex items-center bg-white/70 rounded-sm">
                        <button
                          onClick={() => dispatch(updateQty({ id: item.product.id, size: item.size, color: item.color, qty: item.quantity - 1 }))}
                          className="p-2 text-dark/60 hover:text-dark"
                        >
                          <iconify-icon icon="lucide:minus" class="text-sm"></iconify-icon>
                        </button>
                        <span className="w-8 text-center font-dmsans text-sm">{item.quantity}</span>
                        <button
                          onClick={() => dispatch(updateQty({ id: item.product.id, size: item.size, color: item.color, qty: item.quantity + 1 }))}
                          className="p-2 text-dark/60 hover:text-dark"
                        >
                          <iconify-icon icon="lucide:plus" class="text-sm"></iconify-icon>
                        </button>
                      </div>
                    </div>

                    <div className="hidden md:block col-span-2 text-right font-dmsans font-medium text-dark">
                      ₹{(item.product.price * item.quantity).toLocaleString()}
                    </div>

                    <div className="w-full md:col-span-1 flex justify-end md:justify-center mt-2 md:mt-0 pt-3 md:pt-0">
                      <button
                        onClick={() => dispatch(removeItem({ id: item.product.id, size: item.size, color: item.color }))}
                        className="text-dark/60 hover:text-sale flex items-center gap-1 text-xs font-dmsans transition-colors"
                      >
                        <iconify-icon icon="lucide:trash-2" class="text-base"></iconify-icon> <span className="md:hidden">Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="p-0 md:p-2 sticky top-[var(--header-offset)]">
              <h2 className="font-playfair text-xl font-semibold text-dark mb-6">
                Order Summary
              </h2>

              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Promo Code (Try INDEZA10)"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/70 text-sm font-dmsans outline-none"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-white/75 text-cta font-dmsans text-sm font-semibold hover:bg-rose/25 transition-colors"
                >
                  Apply
                </button>
              </div>

              <div className="space-y-4 mb-6 text-sm font-dmsans text-dark/70">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-dark">₹{subtotal.toLocaleString()}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-sale">
                    <span>Discount</span>
                    <span>-₹{couponDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-dark">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
              </div>

              <div className="flex justify-between items-end pt-1 mb-8">
                <span className="font-dmsans font-medium text-dark">Estimated Total</span>
                <span className="font-playfair text-2xl font-semibold text-cta">₹{total.toLocaleString()}</span>
              </div>

              <div className="flex justify-end">
              <button
                type="button"
                className="self-end w-[100%] h-10 bg-cta text-white font-dmsans font-semibold text-sm tracking-[0.14em] uppercase rounded-sm flex items-center justify-center gap-2 hover:bg-burgundy transition-colors mb-6"
                >
                Checkout <iconify-icon icon="lucide:arrow-right" class="text-lg"></iconify-icon>
              </button>
                </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-center gap-2 text-xs font-dmsans text-dark/60">
                  <iconify-icon icon="lucide:shield-check" class="text-burgundy"></iconify-icon> Secure SSL Checkout
                </div>
                <div className="flex items-center justify-center gap-2 text-xs font-dmsans text-dark/60">
                  <iconify-icon icon="lucide:refresh-ccw" class="text-burgundy"></iconify-icon> Easy 7-Day Returns
                </div>
                <div className="flex items-center justify-center gap-2 text-xs font-dmsans text-dark/60">
                  <iconify-icon icon="lucide:check-circle" class="text-burgundy"></iconify-icon> 100% Authentic Products
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
