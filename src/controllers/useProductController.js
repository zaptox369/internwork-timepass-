import { useState, useEffect, useMemo } from 'react';
import {
  fetchProducts,
  fetchProductById,
  fetchProductsByCategory,
} from '../services/productService';
import { BRAND_NAME, CATEGORIES, FEATURED_CATEGORY } from '../models/brand';
import { HERO_IMAGE_URL, unsplashImg } from '../models/media';
import { formatPrice } from '../models/productModel';

export function useProductController({
  productId = null,
  initialCategory = 'All',
  initialSearch = '',
} = {}) {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    if (productId) {
      fetchProductById(productId)
        .then(async (result) => {
          if (!active) return;
          setProduct(result);
          if (!result) {
            setRelatedProducts([]);
            setError('Product not found.');
            return;
          }
          const sameCategory = await fetchProductsByCategory(result.category);
          if (!active) return;
          setRelatedProducts(
            sameCategory.filter((item) => item.id !== result.id).slice(0, 3)
          );
        })
        .catch((err) => {
          if (!active) return;
          setError(err.message || 'Failed to load product.');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    } else {
      fetchProducts()
        .then((list) => {
          if (!active) return;
          setProducts(list);
        })
        .catch((err) => {
          if (!active) return;
          setError(err.message || 'Failed to load products.');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }

    return () => {
      active = false;
    };
  }, [productId]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matched = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...matched].sort((a, b) => b.rating - a.rating);
    }
    return matched;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const featuredProducts = useMemo(() => products.slice(0, 4), [products]);

  return {
    brandName: BRAND_NAME,
    categories: CATEGORIES,
    featuredCategory: FEATURED_CATEGORY,
    heroImageUrl: unsplashImg(HERO_IMAGE_URL, 1600),
    products,
    filteredProducts,
    featuredProducts,
    product,
    relatedProducts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    loading,
    error,
    formatPrice,
    getImageUrl: unsplashImg,
  };
}
