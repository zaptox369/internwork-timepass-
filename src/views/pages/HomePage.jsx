import { Link } from 'react-router-dom';
import { useProductController } from '../../controllers/useProductController';
import SplitHeadline from '../components/SplitHeadline';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import HoverLink from '../components/HoverLink';

export default function HomePage() {
  const {
    brandName,
    featuredCategory,
    heroImageUrl,
    products,
    featuredProducts,
    loading,
    formatPrice,
    getImageUrl,
  } = useProductController();

  const lookbookItems = [products[4], products[7]].filter(Boolean);

  return (
    <div>
      {/* HERO: 100vh, ink bg, 60% opacity grayscale high-contrast image */}
      <section
        data-nav-theme="dark"
        className="relative -mt-16 min-h-screen bg-ink text-beige flex flex-col justify-end overflow-hidden"
      >
        <div className="absolute inset-0 opacity-60">
          <ProductImage
            src={heroImageUrl}
            alt={`${brandName} campaign editorial`}
            lazy={false}
            hoverZoom={false}
            grayscale
            className="w-full h-full object-cover object-[38%_center] md:object-center"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 md:px-8 pt-28 pb-10 md:pb-14">
          <div className="mb-8 md:mb-10">
            <SplitHeadline
              lineOne="Shivansh"
              lineTwo="Vibes"
              alignPrefix="Shivan"
            />
          </div>

          <div className="border-t border-beige/60 pt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-beige/80">
                COLLECTION 04 / AUTUMN&ndash;WINTER ARCHIVE
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-beige/60">
                12 GARMENTS &mdash; RAW CONSTRUCTION &mdash; LIMITED RUN
              </p>
            </div>

            <Link
              to="/products"
              className="brutal-btn px-10 py-4 text-base tracking-[0.15em] self-start md:self-auto"
            >
              EXPLORE CATALOG &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* MANIFESTO: 12-col grid */}
      <section
        id="manifesto"
        className="max-w-[1440px] mx-auto px-4 md:px-8 py-20 md:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Cols 1 to 4: small uppercase label above a top border */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink pb-2">
              01 / MANIFESTO &mdash; {brandName}
            </p>
            <div className="border-t border-ink pt-4">
              <p className="font-mono text-xs uppercase tracking-widest text-ink/60">
                FORM FOLLOWS WEIGHT.
                <br />
                NO ORNAMENTATION.
              </p>
            </div>
          </div>

          {/* Cols 5 to 12: 32 to 48px uppercase medium text, 3rem indent, key phrases in brown */}
          <div className="lg:col-span-8">
            <p className="font-display font-medium uppercase text-[32px] md:text-[42px] lg:text-[48px] leading-[1.04] tracking-[-0.03em] indent-[3rem] text-ink">
              WE BUILD{' '}
              <span className="text-brown">ARCHITECTURAL UNIFORMS</span>{' '}
              STRIPPED OF SEASONAL NOISE. EVERY GARMENT IS CUT FROM{' '}
              <span className="text-brown">HEAVYWEIGHT INDUSTRIAL TEXTILES</span>{' '}
              ENGINEERED TO HOLD ITS GEOMETRY THROUGH YEARS OF WEAR.
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORY DIVIDER: full-width, top/bottom line borders, huge OUTERWEAR at 12vw in brown */}
      <section
        aria-label="Featured category"
        className="w-full border-y border-line py-3 md:py-4 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex items-baseline justify-between">
          <h2 className="font-display font-bold uppercase text-[12vw] leading-[0.82] tracking-[-0.04em] text-brown">
            {featuredCategory.toUpperCase()}
          </h2>
          <HoverLink
            to={`/products?category=${featuredCategory}`}
            className="hidden md:inline-block font-mono text-xs tracking-widest text-ink"
          >
            VIEW ALL
          </HoverLink>
        </div>
      </section>

      {/* ASYMMETRIC 12-COL PRODUCT GRID */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="flex items-end justify-between mb-12 border-b border-line pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink/70">
            SELECTED PIECES / 01&ndash;04
          </span>
          <HoverLink to="/products" className="font-mono text-xs tracking-widest">
            FULL ARCHIVE (12)
          </HoverLink>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 aspect-[4/5] bg-line animate-pulse" />
            <div className="lg:col-span-5 lg:mt-[128px] aspect-[3/4] bg-line animate-pulse" />
          </div>
        ) : (
          <div className="space-y-16 lg:space-y-24">
            {/* Row 1: 7-col 4:5 next to 5-col 3:4 with 128px top offset */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {featuredProducts[0] && (
                <ProductCard
                  product={featuredProducts[0]}
                  imageUrl={getImageUrl(featuredProducts[0].image, 1000)}
                  formattedPrice={formatPrice(featuredProducts[0].price)}
                  aspectClass="aspect-[4/5]"
                  className="lg:col-span-7"
                />
              )}
              {featuredProducts[1] && (
                <ProductCard
                  product={featuredProducts[1]}
                  imageUrl={getImageUrl(featuredProducts[1].image, 800)}
                  formattedPrice={formatPrice(featuredProducts[1].price)}
                  aspectClass="aspect-[3/4]"
                  className="lg:col-span-5 lg:mt-[128px]"
                />
              )}
            </div>

            {/* Row 2: 5-col 3:4 next to 7-col 4:5 with 128px top offset */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {featuredProducts[2] && (
                <ProductCard
                  product={featuredProducts[2]}
                  imageUrl={getImageUrl(featuredProducts[2].image, 800)}
                  formattedPrice={formatPrice(featuredProducts[2].price)}
                  aspectClass="aspect-[3/4]"
                  className="lg:col-span-5"
                />
              )}
              {featuredProducts[3] && (
                <ProductCard
                  product={featuredProducts[3]}
                  imageUrl={getImageUrl(featuredProducts[3].image, 1000)}
                  formattedPrice={formatPrice(featuredProducts[3].price)}
                  aspectClass="aspect-[4/5]"
                  className="lg:col-span-7 lg:mt-[128px]"
                />
              )}
            </div>
          </div>
        )}
      </section>

      {/* FULL-SCREEN EDITORIAL LOOKBOOK / ATELIER SECTION */}
      <section
        data-nav-theme="dark"
        className="min-h-screen bg-ink text-beige flex flex-col justify-between py-20 md:py-28"
      >
        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-8 flex-1 flex flex-col justify-between gap-16">
          {/* Top Metadata Bar */}
          <div className="border-b border-beige/20 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-beige/60">
            <span>02 / ATELIER STUDY &mdash; {brandName}</span>
            <span>MATERIALITY &amp; SILHOUETTE</span>
          </div>

          {/* 12-Col Editorial Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Statement & Spec Rows */}
            <div className="lg:col-span-5 space-y-10">
              <h2 className="font-display font-bold uppercase text-6xl sm:text-7xl lg:text-[5.5vw] leading-[0.84] tracking-[-0.04em]">
                <span className="block text-beige">BUILT FOR</span>
                <span className="block text-red">SILENCE.</span>
              </h2>

              <p className="text-sm md:text-base leading-relaxed text-beige/75 max-w-md">
                Every seam is reinforced for structural longevity. No logos, no
                fast cycles&mdash;only dense weaves, raw selvedge, and sharp
                architectural volume.
              </p>

              <div className="border-t border-beige/20 divide-y divide-beige/20 font-mono text-xs uppercase tracking-widest">
                <div className="py-3.5 flex justify-between">
                  <span className="text-beige/50">01 / JERSEY</span>
                  <span>320GSM COMBED COTTON</span>
                </div>
                <div className="py-3.5 flex justify-between">
                  <span className="text-beige/50">02 / DENIM</span>
                  <span>14OZ JAPANESE SELVEDGE</span>
                </div>
                <div className="py-3.5 flex justify-between">
                  <span className="text-beige/50">03 / SHELL</span>
                  <span>BONDED TECHNICAL NYLON</span>
                </div>
                <div className="py-3.5 flex justify-between">
                  <span className="text-beige/50">04 / EDITION</span>
                  <span className="text-red">NUMBERED ARCHIVE</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/products"
                  className="brutal-btn px-10 py-4 text-sm tracking-[0.18em]"
                >
                  VIEW FULL ARCHIVE &rarr;
                </Link>
              </div>
            </div>

            {/* Right: Staggered Lookbook Plates */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 items-start">
              {lookbookItems.map((item, idx) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className={`group block ${idx === 1 ? 'sm:mt-20' : ''}`}
                >
                  <div className="overflow-hidden bg-beige/5 aspect-[3/4]">
                    <ProductImage
                      src={getImageUrl(item.image, 900)}
                      alt={item.name}
                    />
                  </div>
                  <div className="pt-3 border-b border-beige/25 pb-2.5 flex items-baseline justify-between gap-4 transition-colors duration-200 group-hover:border-red">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-beige/60">
                      FIG. 0{idx === 0 ? 5 : 8} &mdash; {item.name}
                    </span>
                    <span className="font-mono text-xs text-beige shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="border-t border-beige/20 pt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-beige/40">
            <span>LAT 52.5200 N / LON 13.4050 E</span>
            <span>SEASONAL DROP 04</span>
          </div>
        </div>
      </section>
    </div>
  );
}
