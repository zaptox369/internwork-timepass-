import { useCartContext } from '../context/CartContext';
import { BRAND_NAME } from '../models/brand';
import { unsplashImg } from '../models/media';
import { formatPrice } from '../models/productModel';

const SHIPPING_THRESHOLD = 300;
const FLAT_SHIPPING_FEE = 18;

export function useCartController() {
  const {
    items,
    itemCount,
    subtotal,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCartContext();

  const shipping =
    items.length === 0 || subtotal >= SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const total = subtotal + shipping;

  return {
    brandName: BRAND_NAME,
    items,
    itemCount,
    subtotal,
    shipping,
    total,
    freeShippingThreshold: SHIPPING_THRESHOLD,
    addToCart: addItem,
    removeFromCart: removeItem,
    updateQuantity,
    clearCart,
    formatPrice,
    getImageUrl: unsplashImg,
  };
}
