import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer">
        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="inline-block">
            <div className="font-cormorant text-3xl font-semibold tracking-wide text-dark">Label Indeza</div>
            <div className="font-dmsans text-xs tracking-[0.15em] uppercase text-dark/60 mt-1">By C.H.R</div>
          </Link>

          <a href="mailto:label-indeza@gmail.com" className="inline-flex items-center gap-2 text-sm font-dmsans text-dark/70 hover:text-cta">
            <iconify-icon icon="lucide:mail" className="text-base"></iconify-icon>
            label-indeza@gmail.com
          </a>

          <div className="flex gap-3 mt-2">
            <a href="https://www.instagram.com/label_indeza?igsh=bXFxM21sbDNmbjk3" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/70 hover:bg-white rounded-full flex items-center justify-center transition-colors border border-dark/10">
              <iconify-icon icon="lucide:instagram" className="text-lg text-dark"></iconify-icon>
            </a>
            <a href="https://chat.whatsapp.com/IIN5uNCTlhe0yd7783rN9E?mode=gi_t" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/70 hover:bg-white rounded-full flex items-center justify-center transition-colors border border-dark/10">
              <iconify-icon icon="lucide:message-circle" className="text-lg text-dark"></iconify-icon>
            </a>
          </div>

          <div className="text-xs text-dark/60 mt-4">© {new Date().getFullYear()} Label Indeza. All rights reserved.</div>
        </div>

        {/* Policies */}
        <div className="footer-col footer-policies">
          <h4>Policies</h4>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/shipping">Shipping Policy</Link>
          <Link to="/returns">Exchange & Return Policy</Link>
        </div>

        {/* Information */}
        <div className="footer-col footer-information">
          <h4>Information</h4>
          <Link to="/account">Login</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/size-guide">Size Guide</Link>
          <Link to="/returns">Returns & Exchanges</Link>
        </div>

        {/* Newsletter */}
        <div className="footer-col footer-newsletter">
          <h4>Newsletter</h4>
          <div className="text-sm text-dark/70 mb-3 font-dmsans">A short sentence describing what someone will receive by subscribing.</div>
          <form onSubmit={e => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="Your e-mail"
              className="flex-1 bg-white/70 border border-dark/10 rounded-sm px-3 py-2 text-sm font-dmsans text-dark placeholder:text-dark/50 focus:outline-none focus:border-cta transition-colors"
            />
            <button className="bg-dark text-white px-4 py-2 rounded-sm font-dmsans text-sm tracking-wide">
              Subscribe
            </button>
          </form>
        </div>

        {/* Secure payment */}
        <div className="footer-col footer-payments">
          <h4>Secure payment</h4>
          <div className="flex gap-2">
            <div className="w-10 h-7 bg-white/70 rounded flex items-center justify-center border border-dark/10">
              <iconify-icon icon="lucide:credit-card" className="text-sm text-dark/70"></iconify-icon>
            </div>
            <div className="w-10 h-7 bg-white/70 rounded flex items-center justify-center border border-dark/10">
              <iconify-icon icon="lucide:smartphone" className="text-sm text-dark/70"></iconify-icon>
            </div>
            <div className="w-10 h-7 bg-white/70 rounded flex items-center justify-center border border-dark/10">
              <iconify-icon icon="lucide:wallet" className="text-sm text-dark/70"></iconify-icon>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
