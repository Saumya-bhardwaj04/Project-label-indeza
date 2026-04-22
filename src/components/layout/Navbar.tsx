import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks/redux';

const navLinks = [
  { label: 'New Arrivals', href: '/shop/new-in' },
  { label: 'Dresses', href: '/shop/dresses' },
  { label: 'Co-ords', href: '/shop/coords' },
  { label: 'Resort Wear', href: '/shop/resort-wear' },
  { label: 'Swimwear', href: '/shop/swimwear' },
  { label: 'Tops', href: '/shop/tops' },
  { label: 'Sale', href: '/shop/sale', sale: true },
];

const currencyCountries = [
  'Australia',
  'Austria',
  'Belgium',
  'Canada',
  'Czechia',
  'Denmark',
  'Finland',
  'France',
  'Germany',
  'Hong Kong SAR',
  'India',
  'Ireland',
  'Italy',
  'Netherlands',
  'Norway',
  'Spain',
  'Sweden',
  'Switzerland',
  'United Kingdom',
  'United States',
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [mobileCurrencyOpen, setMobileCurrencyOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [query, setQuery] = useState('');

  const searchRef = useRef<HTMLInputElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const cartItems = useAppSelector(state => state.cart.items);
  const wishlistItems = useAppSelector(state => state.wishlist.items);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!currencyRef.current) return;
      if (!currencyRef.current.contains(event.target as Node)) {
        setCurrencyOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${query}`);
      setSearchOpen(false);
      setDrawerOpen(false);
      setMobileCurrencyOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`site-nav transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}
        id="navbar"
      >
        <div className="page-container">
          <div className="nav-top">
            <div className="flex items-center gap-4">
              <button
                className="md:hidden text-dark hover:text-cta transition-colors"
                onClick={() => setDrawerOpen(true)}
              >
                <iconify-icon icon="lucide:menu" className="text-xl"></iconify-icon>
              </button>

              <button
                id="search-btn"
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-dark hover:text-cta transition-colors hidden md:block"
              >
                <iconify-icon icon="lucide:search" className="text-xl"></iconify-icon>
              </button>

              <form
                onSubmit={handleSearch}
                className="hidden md:block transition-all duration-300"
                style={{ maxWidth: searchOpen ? '240px' : '0', opacity: searchOpen ? 1 : 0, overflow: 'hidden' }}
              >
                <input
                  ref={searchRef}
                  type="text"
                  id="search-input"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="border-b border-transparent hover:border-rose focus:border-cta outline-none bg-transparent w-full transition-all duration-300 text-sm text-dark placeholder:text-dark/50 font-dmsans"
                />
              </form>
            </div>

            <Link to="/" id="logo-link" className="nav-logo">
              Label Indeza
              <small style={{ textAlign: 'center', display: 'block', width: '100%' }}>By C.H.R</small>
            </Link>

            <div className="nav-right">
              <div className="relative hidden md:block" ref={currencyRef}>
                <button
                  id="currency-selector"
                  type="button"
                  onClick={() => setCurrencyOpen(prev => !prev)}
                  className="flex items-center gap-1.5 text-sm text-dark hover:text-cta transition-colors font-dmsans"
                >
                  <span>{selectedCountry} (INR ₹)</span>
                  <iconify-icon icon="lucide:chevron-down" className={`text-base transition-transform ${currencyOpen ? 'rotate-180' : ''}`}></iconify-icon>
                </button>

                {currencyOpen && (
                  <div className="absolute right-0 top-full mt-2 w-[270px] max-h-80 overflow-y-auto bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] z-[1200]">
                    {currencyCountries.map(country => (
                      <button
                        key={country}
                        type="button"
                        onClick={() => {
                          setSelectedCountry(country);
                          setCurrencyOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-5 py-2.5 text-left text-[15px] text-dark hover:bg-cream/70 font-dmsans"
                      >
                        <span>{country} (INR ₹)</span>
                        {selectedCountry === country && (
                          <iconify-icon icon="lucide:check" className="text-sm text-dark"></iconify-icon>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/account" id="account-link" className="hidden md:block text-dark hover:text-cta transition-colors">
                <iconify-icon icon="lucide:user" className="text-xl"></iconify-icon>
              </Link>

              <Link to="/wishlist" id="wishlist-link" className="relative text-dark hover:text-cta transition-colors">
                <iconify-icon icon="lucide:heart" className="text-xl"></iconify-icon>
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-burgundy text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link to="/cart" id="cart-link" className="relative text-dark hover:text-cta transition-colors">
                <iconify-icon icon="lucide:shopping-bag" className="text-xl"></iconify-icon>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-burgundy text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <div className="nav-links hidden md:flex">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={link.sale ? 'text-sale' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {drawerOpen && (
        <div className="mobile-drawer fixed inset-0 z-[1205] flex md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              setDrawerOpen(false);
              setMobileCurrencyOpen(false);
            }}
          />
          <aside className="mobile-drawer-panel absolute left-0 top-0 bottom-0 w-[min(86vw,320px)] bg-cream py-6 shadow-xl flex flex-col">
            <div className="mobile-drawer-header flex items-center justify-between mb-5 pb-3 border-b border-rose/30">
              <span className="font-cormorant text-2xl font-semibold text-dark">Label Indeza</span>
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  setMobileCurrencyOpen(false);
                }}
                className="text-dark hover:text-cta"
              >
                <iconify-icon icon="lucide:x" className="text-2xl"></iconify-icon>
              </button>
            </div>

            <form onSubmit={handleSearch} className="mobile-drawer-search flex items-center border-b border-dark/20 pb-2 mb-4">
              <iconify-icon icon="lucide:search" className="text-lg text-dark/50 mr-2"></iconify-icon>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search styles..."
                className="flex-1 bg-transparent outline-none text-sm font-dmsans text-dark"
              />
            </form>

            <nav className="mobile-drawer-nav flex flex-col font-dmsans">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => {
                    setDrawerOpen(false);
                    setMobileCurrencyOpen(false);
                  }}
                  className={`mobile-drawer-link text-base font-medium ${link.sale ? 'text-sale' : 'text-dark hover:text-cta'}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mobile-drawer-bottom mt-auto pt-4 border-t border-rose/30 grid grid-cols-2 gap-3 font-dmsans text-sm">
              <Link
                to="/account"
                onClick={() => {
                  setDrawerOpen(false);
                  setMobileCurrencyOpen(false);
                }}
                className="flex items-center gap-2 text-dark/70 hover:text-cta"
              >
                <iconify-icon icon="lucide:user" className="text-lg"></iconify-icon> My Account
              </Link>

              <div className="mobile-currency-wrap relative">
                <button
                  type="button"
                  onClick={() => setMobileCurrencyOpen(prev => !prev)}
                  className="w-full flex items-center justify-end gap-2 text-dark/70 hover:text-cta"
                >
                  <span>{selectedCountry} (INR ₹)</span>
                  <iconify-icon icon="lucide:chevron-down" className={`text-sm transition-transform ${mobileCurrencyOpen ? 'rotate-180' : ''}`}></iconify-icon>
                </button>

                {mobileCurrencyOpen && (
                  <div className="mobile-currency-menu absolute right-0 bottom-full mb-2 w-[210px] max-h-44 overflow-y-auto bg-white border border-dark/10 shadow-lg z-10">
                    {currencyCountries.map(country => (
                      <button
                        key={`mobile-${country}`}
                        type="button"
                        onClick={() => {
                          setSelectedCountry(country);
                          setMobileCurrencyOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-[13px] text-dark hover:bg-cream/70 flex items-center justify-between"
                      >
                        <span>{country} (INR ₹)</span>
                        {selectedCountry === country && <iconify-icon icon="lucide:check" className="text-sm"></iconify-icon>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
