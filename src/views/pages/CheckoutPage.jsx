import { Link } from 'react-router-dom';
import { useCheckoutController } from '../../controllers/useCheckoutController';

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    shippingCost,
    total,
    formData,
    handleFieldChange,
    submitOrder,
    submitting,
    error,
    confirmation,
    formatPrice,
  } = useCheckoutController();

  if (confirmation) {
    return (
      <div className="max-w-[900px] mx-auto px-4 md:px-8 py-20">
        <div className="border border-ink p-8 md:p-12 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] bg-red text-beige inline-block px-3 py-1 font-bold">
            ORDER CONFIRMED (UI DEMO)
          </p>
          <h1 className="font-display font-bold uppercase text-4xl md:text-6xl tracking-[-0.04em] leading-[0.88]">
            DISPATCH REGISTERED
          </h1>
          <div className="border-y border-line py-5 space-y-2 font-mono text-xs uppercase tracking-widest">
            <div className="flex justify-between">
              <span className="text-ink/60">ORDER REFERENCE</span>
              <span>{confirmation.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/60">ITEMS</span>
              <span>{confirmation.itemCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/60">TOTAL CHARGED</span>
              <span>{formatPrice(confirmation.total)}</span>
            </div>
          </div>
          <Link to="/products" className="brutal-btn">
            RETURN TO ARCHIVE
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
      <div className="border-b border-ink pb-6 mb-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brown mb-2">
          CLIENT DISPATCH / UI ONLY
        </p>
        <h1 className="font-display font-bold uppercase text-5xl md:text-7xl tracking-[-0.04em] leading-[0.85]">
          CHECKOUT
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <form onSubmit={submitOrder} className="lg:col-span-7 space-y-10">
          {error && (
            <div className="border border-red p-4 font-mono text-xs uppercase text-red">
              {error}
            </div>
          )}

          {/* Shipping Section */}
          <section className="space-y-6">
            <h2 className="font-display font-bold uppercase text-2xl tracking-[-0.04em] border-b border-line pb-3">
              01 / SHIPPING DETAILS
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
                >
                  FULL NAME *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    handleFieldChange('fullName', e.target.value)
                  }
                  placeholder="ELENA VANCE"
                  className="brutal-input"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
                >
                  EMAIL ADDRESS *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="CLIENT@DOMAIN.COM"
                  className="brutal-input"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
              >
                STREET ADDRESS *
              </label>
              <input
                id="checkout-address"
                type="text"
                required
                value={formData.address}
                onChange={(e) => handleFieldChange('address', e.target.value)}
                placeholder="42 BRUTALIST AVE, SUITE 04"
                className="brutal-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label
                  htmlFor="checkout-city"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
                >
                  CITY *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => handleFieldChange('city', e.target.value)}
                  placeholder="BERLIN"
                  className="brutal-input"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-postal"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
                >
                  POSTAL CODE *
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  required
                  value={formData.postalCode}
                  onChange={(e) =>
                    handleFieldChange('postalCode', e.target.value)
                  }
                  placeholder="10115"
                  className="brutal-input"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-country"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
                >
                  COUNTRY
                </label>
                <input
                  id="checkout-country"
                  type="text"
                  value={formData.country}
                  onChange={(e) => handleFieldChange('country', e.target.value)}
                  placeholder="GERMANY"
                  className="brutal-input"
                />
              </div>
            </div>
          </section>

          {/* Payment UI Only */}
          <section className="space-y-6">
            <h2 className="font-display font-bold uppercase text-2xl tracking-[-0.04em] border-b border-line pb-3">
              02 / PAYMENT (MOCK UI)
            </h2>
            <div>
              <label
                htmlFor="checkout-card"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
              >
                CARD NUMBER (PLACEHOLDER ONLY)
              </label>
              <input
                id="checkout-card"
                type="text"
                value={formData.cardLastFour}
                onChange={(e) =>
                  handleFieldChange('cardLastFour', e.target.value)
                }
                placeholder="0000 0000 0000 4242"
                className="brutal-input font-mono"
              />
            </div>
          </section>

          <button
            type="submit"
            disabled={submitting || items.length === 0}
            className="brutal-btn w-full sm:w-auto px-12 py-4 text-base tracking-[0.15em]"
          >
            {submitting
              ? 'PROCESSING...'
              : `PLACE ORDER — ${formatPrice(total)}`}
          </button>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5 border border-ink p-6 md:p-8 space-y-6">
          <h2 className="font-display font-bold uppercase text-2xl tracking-[-0.04em] border-b border-line pb-4">
            BAG OVERVIEW
          </h2>

          {items.length === 0 ? (
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase text-ink/60">
                NO ITEMS IN BAG.
              </p>
              <Link to="/products" className="brutal-btn-outline w-full">
                BROWSE CATALOG
              </Link>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.size}`}
                    className="py-3 flex justify-between gap-4 text-xs"
                  >
                    <div>
                      <p className="font-display font-bold uppercase text-sm">
                        {item.name}
                      </p>
                      <p className="font-mono text-[11px] text-ink/60">
                        SIZE {item.size} &times; {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-ink pt-4 space-y-2 font-mono text-xs uppercase">
                <div className="flex justify-between">
                  <span className="text-ink/70">SUBTOTAL</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink/70">SHIPPING</span>
                  <span>
                    {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="border-t border-line pt-3 flex justify-between text-sm font-bold">
                  <span>TOTAL</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
