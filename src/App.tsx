import { useLayoutEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MiniCartDrawer from './components/cart/MiniCartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import SearchResults from './pages/SearchResults';

const Placeholder = ({ name }: { name: string }) => (
  <div className="min-h-[60vh] flex items-center justify-center bg-cream">
    <p className="font-playfair text-2xl text-dark/60">{name} - Coming Soon</p>
  </div>
);

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <ScrollToTop />
        <AnnouncementBar />
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop/:category" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<Placeholder name="Account" />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/returns" element={<Placeholder name="Returns & Exchanges" />} />
            <Route path="/shipping" element={<Placeholder name="Shipping Policy" />} />
            <Route path="/about" element={<Placeholder name="About Us" />} />
            <Route path="/contact" element={<Placeholder name="Contact" />} />
            <Route path="/track-order" element={<Placeholder name="Track Order" />} />
            <Route path="/size-guide" element={<Placeholder name="Size Guide" />} />
            <Route path="/faq" element={<Placeholder name="FAQ" />} />
            <Route path="/privacy" element={<Placeholder name="Privacy Policy" />} />
            <Route path="/terms" element={<Placeholder name="Terms & Conditions" />} />
            <Route path="*" element={<Placeholder name="404 - Page Not Found" />} />
          </Routes>
        </div>
        <Footer />
        <MiniCartDrawer />
      </div>
    </BrowserRouter>
  );
}
