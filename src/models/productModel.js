import { unsplashImg } from './media';

/**
 * Normalizes a raw product record from the data source into the Product model shape.
 */
export function createProduct(raw) {
  return {
    id: String(raw.id),
    name: String(raw.name),
    price: Number(raw.price),
    category: String(raw.category),
    rating: Number(raw.rating),
    description: String(raw.description),
    sizes: Array.isArray(raw.sizes) ? raw.sizes : [],
    image: raw.image ? String(raw.image) : '',
    getImageUrl(width = 800) {
      return unsplashImg(this.image, width);
    },
  };
}

export function formatPrice(amount) {
  return `$${Number(amount).toFixed(2)}`;
}
