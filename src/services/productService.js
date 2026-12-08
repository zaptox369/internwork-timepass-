import rawProducts from '../data/products.json';
import { createProduct } from '../models/productModel';

const SIMULATED_DELAY_MS = 120;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchProducts() {
  await delay(SIMULATED_DELAY_MS);
  return rawProducts.map(createProduct);
}

export async function fetchProductById(id) {
  await delay(SIMULATED_DELAY_MS);
  const found = rawProducts.find((item) => String(item.id) === String(id));
  return found ? createProduct(found) : null;
}

export async function fetchProductsByCategory(category) {
  await delay(SIMULATED_DELAY_MS);
  const all = rawProducts.map(createProduct);
  if (!category || category === 'All') {
    return all;
  }
  return all.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );
}
