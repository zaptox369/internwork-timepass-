import { Link } from 'react-router-dom';
import { useCartController } from '../../controllers/useCartController';
import ProductImage from '../components/ProductImage';
import HoverLink from '../components/HoverLink';

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    shipping,
    total,
    freeShippingThreshold,
    removeFromCart,
    updateQuantity,
    clearCart,
    formatPrice,
    getImageUrl,
  } = useCartController();

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
      <div className="border-b border-ink pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brown mb-2">
            ORDER MANIFEST
          </p>
          <h1 className="font-display font-bold uppercase text-5xl md:text-7xl tracking-[-0.04em] leading-[0.85]">
            SHOPPING BAG [{itemCount}]
          </h1>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="font-mono text-xs uppercase tracking-widest text-red hover:text-ink transition-colors self-start sm:self-auto"
          >
            CLEAR BAG
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="border border-line py-24 text-center space-y-6">
          <p className="font-display font-bold uppercase text-3xl md:text-4xl tracking-[-0.04em]">
            YOUR BAG IS EMPTY
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-ink/60">
            EXPLORE THE ARCHIVE TO ADD GARMENTS
          </p>
          <Link to="/products" className="brutal-btn">
            SHOP COLLECTION
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 divide-y divide-line border-t border-b border-line">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="py-6 flex flex-col sm:flex-row gap-6"
              >
                <Link
                  to={`/products/${item.id}`}
                  className="w-full sm:w-28 aspect-[4/5] bg-ink overflow-hidden shrink-0 group"
                >
                  <ProductImage
                    src={getImageUrl(item.image, 400)}
                    alt={item.name}
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-brown mb-1">
                        {item.category} &mdash; SIZE {item.size}
                      </p>
                      <Link
                        to={`/products/${item.id}`}
                        className="font-display font-bold uppercase text-xl tracking-[-0.04em] hover:text-red transition-colors"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <p className="font-mono text-sm">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-ink">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.id, item.size, item.quantity - 1)
                        }
                        className="w-9 h-9 font-mono text-sm hover:bg-ink hover:text-beige transition-colors"
                      >
                        &minus;
                      </button>
                      <span className="w-10 text-center font-mono text-xs">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.id, item.size, item.quantity + 1)
                        }
                        className="w-9 h-9 font-mono text-sm hover:bg-ink hover:text-beige transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="font-mono text-[11px] uppercase tracking-widest text-ink/60 hover:text-red transition-colors"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Box */}
          <aside className="lg:col-span-4 border border-ink p-6 md:p-8 space-y-6">
            <h2 className="font-display font-bold uppercase text-2xl tracking-[-0.04em] border-b border-line pb-4">
              SUMMARY
            </h2>

            <div className="space-y-3 font-mono text-xs uppercase tracking-wider">
              <div className="flex justify-between">
                <span className="text-ink/70">SUBTOTAL</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/70">SHIPPING</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] text-brown">
                  ADD {formatPrice(freeShippingThreshold - subtotal)} MORE FOR
                  COMPLIMENTARY SHIPPING
                </p>
              )}
              <div className="border-t border-ink pt-4 flex justify-between text-sm font-bold">
                <span>TOTAL</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Link to="/checkout" className="brutal-btn w-full">
                PROCEED TO CHECKOUT &rarr;
              </Link>
              <div className="text-center pt-1">
                <HoverLink to="/products" className="font-mono text-xs">
                  CONTINUE SHOPPING
                </HoverLink>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
