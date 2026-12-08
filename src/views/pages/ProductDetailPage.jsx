import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProductController } from '../../controllers/useProductController';
import { useCartController } from '../../controllers/useCartController';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import HoverLink from '../components/HoverLink';

export default function ProductDetailPage() {
  const { id } = useParams();
  const {
    product,
    relatedProducts,
    loading,
    error,
    formatPrice,
    getImageUrl,
  } = useProductController({ productId: id });
  const { addToCart } = useCartController();

  const [selectedSize, setSelectedSize] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
    setAddedFeedback(false);
  }, [product]);

  const handleAddToCart = () => {
    if (!product || !selectedSize) return;
    addToCart(product, selectedSize, 1);
    setAddedFeedback(true);
  };

  if (loading) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 aspect-[4/5] bg-line animate-pulse" />
          <div className="lg:col-span-5 space-y-6">
            <div className="h-10 bg-line animate-pulse w-3/4" />
            <div className="h-6 bg-line animate-pulse w-1/4" />
            <div className="h-24 bg-line animate-pulse w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-24 text-center space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-red">
          ITEM NOT FOUND
        </p>
        <h1 className="font-display font-bold uppercase text-5xl tracking-[-0.04em]">
          GARMENT UNAVAILABLE
        </h1>
        <Link to="/products" className="brutal-btn">
          RETURN TO CATALOG
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10 md:py-16">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink/60">
        <HoverLink to="/products" className="text-ink">
          CATALOG
        </HoverLink>
        <span>/</span>
        <HoverLink
          to={`/products?category=${product.category}`}
          className="text-ink"
        >
          {product.category}
        </HoverLink>
        <span>/</span>
        <span className="text-brown truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Image Column */}
        <div className="lg:col-span-7 group overflow-hidden bg-ink aspect-[4/5]">
          <ProductImage
            src={getImageUrl(product.image, 1200)}
            alt={product.name}
            lazy={false}
          />
        </div>

        {/* Details Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
          <div className="border-b border-ink pb-6 space-y-3">
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
              <span className="text-brown">{product.category}</span>
              <span>RATING {product.rating.toFixed(1)} / 5.0</span>
            </div>
            <h1 className="font-display font-bold uppercase text-4xl md:text-5xl tracking-[-0.04em] leading-[0.88]">
              {product.name}
            </h1>
            <p className="font-mono text-2xl text-ink pt-1">
              {formatPrice(product.price)}
            </p>
          </div>

          <p className="text-sm md:text-base leading-relaxed text-ink/85">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
              <span>SELECT SIZE</span>
              <span className="text-brown">SELECTED: {selectedSize}</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setAddedFeedback(false);
                    }}
                    className={`py-3 font-mono text-xs uppercase tracking-widest border transition-colors duration-200 ${
                      isSelected
                        ? 'bg-ink text-beige border-ink font-bold'
                        : 'bg-transparent text-ink border-ink/40 hover:border-red hover:bg-red hover:text-beige'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className="brutal-btn w-full py-4 text-base tracking-[0.15em]"
            >
              ADD TO BAG &mdash; {formatPrice(product.price)}
            </button>

            {addedFeedback && (
              <div className="bg-ink text-beige px-4 py-3 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                <span className="text-red">ADDED ({selectedSize}) TO BAG</span>
                <Link
                  to="/cart"
                  className="underline underline-offset-4 hover:text-red"
                >
                  VIEW BAG &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* Spec table */}
          <div className="border-t border-line pt-6 space-y-2.5 font-mono text-[11px] uppercase tracking-widest text-ink/70">
            <div className="flex justify-between">
              <span>SKU</span>
              <span className="text-ink">{product.id.toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span>SHIPPING</span>
              <span className="text-ink">COMPLIMENTARY OVER $300</span>
            </div>
            <div className="flex justify-between">
              <span>RETURNS</span>
              <span className="text-ink">14 DAYS ARCHIVE POLICY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-line">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display font-bold uppercase text-3xl md:text-4xl tracking-[-0.04em]">
              MORE IN {product.category}
            </h2>
            <HoverLink
              to={`/products?category=${product.category}`}
              className="font-mono text-xs tracking-widest"
            >
              VIEW ALL
            </HoverLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                imageUrl={getImageUrl(item.image, 800)}
                formattedPrice={formatPrice(item.price)}
                aspectClass="aspect-[4/5]"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
