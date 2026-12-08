import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCartController } from '../../controllers/useCartController';
import { useAuthController } from '../../controllers/useAuthController';
import HoverLink from './HoverLink';

export default function Navbar() {
  const { brandName, itemCount } = useCartController();
  const { isAuthenticated } = useAuthController();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const updateContrast = () => {
      const darkSections = document.querySelectorAll('[data-nav-theme="dark"]');
      let isOverDark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 32 && rect.bottom >= 32) {
          isOverDark = true;
        }
      });
      setOverDark(isOverDark);
    };

    const rafId = requestAnimationFrame(updateContrast);
    window.addEventListener('scroll', updateContrast, { passive: true });
    window.addEventListener('resize', updateContrast);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateContrast);
      window.removeEventListener('resize', updateContrast);
    };
  }, [pathname]);

  const isShopActive = pathname.startsWith('/products');
  const isAuthActive = pathname === '/login' || pathname === '/register';
  const isCartActive = pathname === '/cart';

  const handleEditorialClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate('/');
    setTimeout(() => {
      const target = document.getElementById('manifesto');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          overDark ? 'text-beige drop-shadow' : 'text-ink'
        }`}
      >
        <nav
          aria-label="Primary"
          className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between"
        >
          {/* Brand Left */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display font-bold uppercase text-[24px] leading-none tracking-[-0.04em]"
          >
            {brandName}
          </Link>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center gap-10 text-xs font-semibold tracking-[0.18em]">
            <HoverLink
              to="/products"
              className={isShopActive ? 'text-red' : ''}
            >
              Shop
            </HoverLink>
            <HoverLink href="#manifesto" onClick={handleEditorialClick}>
              Editorial
            </HoverLink>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <Link
              to="/products?focus=search"
              aria-label="Search catalog"
              className="hover:text-red transition-colors duration-200"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </Link>

            <Link
              to="/login"
              aria-label={isAuthenticated ? 'Account' : 'Sign in'}
              className={`hidden sm:inline-block font-mono text-xs font-semibold uppercase tracking-widest hover:text-red transition-colors duration-200 ${
                isAuthActive ? 'text-red' : ''
              }`}
            >
              {isAuthenticated ? 'ACCT' : 'LOG IN'}
            </Link>

            <Link
              to="/cart"
              aria-label={`Cart with ${itemCount} items`}
              className={`relative inline-flex items-center gap-1.5 hover:text-red transition-colors duration-200 ${
                isCartActive ? 'text-red' : ''
              }`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <path d="M6 6h15l-1.5 9h-12z" />
                <path d="M6 6L5 2H2" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              <span className="font-mono text-xs font-bold">
                [{itemCount}]
              </span>
            </Link>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className={`md:hidden font-mono text-xs uppercase tracking-widest border px-2 py-1 ${
                overDark ? 'border-beige' : 'border-ink'
              }`}
            >
              {mobileOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </nav>
      </header>

      {/* Minimal Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 z-30 bg-ink text-beige border-t border-beige/20 px-6 py-8 md:hidden">
          <div className="flex flex-col gap-6 font-display text-3xl font-bold uppercase tracking-[-0.04em]">
            <Link to="/products" onClick={() => setMobileOpen(false)}>
              Shop
            </Link>
            <a href="#manifesto" onClick={handleEditorialClick}>
              Editorial
            </a>
            <Link to="/cart" onClick={() => setMobileOpen(false)}>
              Bag [{itemCount}]
            </Link>
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              {isAuthenticated ? 'Account' : 'Login'}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
