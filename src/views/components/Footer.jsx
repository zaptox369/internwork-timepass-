import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartController } from '../../controllers/useCartController';
import HoverLink from './HoverLink';

export default function Footer() {
  const { brandName } = useCartController();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-beige text-ink border-t border-line pt-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-16">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brown">
              INDEX / 04
            </p>
            <p className="text-sm leading-relaxed text-ink/80 max-w-xs">
              Architectural silhouettes built from raw cotton, bonded wool, and
              industrial hardware. Designed for permanence.
            </p>
            <p className="font-mono text-xs text-ink/60">
              BERLIN / TOKYO / NEW YORK
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brown">
              CATALOG
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <HoverLink to="/products">All Garments</HoverLink>
              </li>
              <li>
                <HoverLink to="/products?category=Outerwear">
                  Outerwear
                </HoverLink>
              </li>
              <li>
                <HoverLink to="/products?category=Tops">Tops</HoverLink>
              </li>
              <li>
                <HoverLink to="/products?category=Bottoms">Bottoms</HoverLink>
              </li>
              <li>
                <HoverLink to="/products?category=Accessories">
                  Accessories
                </HoverLink>
              </li>
            </ul>
          </div>

          {/* Col 3: Client */}
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brown">
              CLIENT
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <HoverLink to="/cart">Shopping Bag</HoverLink>
              </li>
              <li>
                <HoverLink to="/checkout">Checkout</HoverLink>
              </li>
              <li>
                <HoverLink to="/login">Sign In</HoverLink>
              </li>
              <li>
                <HoverLink to="/register">Register</HoverLink>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter Block in Ink */}
          <div className="bg-ink text-beige p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-beige/60 mb-2">
                DISPATCH
              </p>
              <p className="font-display font-bold uppercase text-lg tracking-[-0.04em] leading-tight mb-5">
                DROP ALERTS &amp; ARCHIVE RELEASES
              </p>
            </div>

            {subscribed ? (
              <p className="font-mono text-xs uppercase text-red py-3 border-b border-red">
                REGISTERED FOR DISPATCH
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="sr-only" htmlFor="footer-newsletter">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="EMAIL@DOMAIN.COM"
                  className="w-full bg-transparent border-0 border-b border-beige/50 py-2 text-xs font-mono text-beige placeholder:text-beige/40 focus:outline-none focus:border-red transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="w-full bg-red text-beige font-display font-bold uppercase tracking-widest text-xs py-2.5 transition-colors duration-200 hover:bg-beige hover:text-ink"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="border-t border-line py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-ink/60">
          <span>&copy; {new Date().getFullYear()} {brandName}</span>
          <div className="flex gap-6">
            <Link to="/products" className="hover:text-ink transition-colors">
              ARCHIVE 04
            </Link>
            <span>ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </div>

      {/* Huge Ghost Brand Title at 8vw in line grey */}
      <div
        aria-hidden="true"
        className="w-full text-center select-none pointer-events-none leading-[0.82] pb-2"
      >
        <span className="block font-display font-bold uppercase text-[8vw] tracking-[-0.04em] text-line">
          {brandName}
        </span>
      </div>
    </footer>
  );
}
