import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProductController } from '../../controllers/useProductController';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const focusSearch = searchParams.get('focus') === 'search';
  const searchInputRef = useRef(null);

  const {
    categories,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    loading,
    error,
    formatPrice,
    getImageUrl,
  } = useProductController({ initialCategory });

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    setSelectedCategory(paramCat);
  }, [searchParams, setSelectedCategory]);

  useEffect(() => {
    if (focusSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [focusSearch]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
      {/* Header */}
      <div className="border-b border-ink pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brown mb-2">
            ARCHIVE CATALOG
          </p>
          <h1 className="font-display font-bold uppercase text-5xl md:text-7xl tracking-[-0.04em] leading-[0.85]">
            {selectedCategory === 'All' ? 'ALL GARMENTS' : selectedCategory}
          </h1>
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-ink/70">
          SHOWING {filteredProducts.length} ITEMS
        </p>
      </div>

      {/* Filters, Search & Sort Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
        <div className="lg:col-span-6 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active =
              selectedCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategorySelect(cat)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-widest border transition-colors duration-200 ${
                  active
                    ? 'bg-ink text-beige border-ink'
                    : 'bg-transparent text-ink border-ink/30 hover:border-red hover:bg-red hover:text-beige'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-4">
          <label
            htmlFor="catalog-search"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60 mb-1"
          >
            SEARCH ARCHIVE
          </label>
          <div className="relative">
            <input
              ref={searchInputRef}
              id="catalog-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="TYPE GARMENT NAME OR MATERIAL..."
              className="brutal-input pr-12 font-mono text-xs uppercase"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-widest text-red hover:text-ink"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="catalog-sort"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60 mb-1"
          >
            SORT BY
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="brutal-input font-mono text-xs uppercase cursor-pointer bg-beige"
          >
            <option value="featured">FEATURED</option>
            <option value="price-asc">PRICE: LOW &rarr; HIGH</option>
            <option value="price-desc">PRICE: HIGH &rarr; LOW</option>
            <option value="rating">TOP RATED</option>
          </select>
        </div>
      </div>

      {/* Content */}
      {error && (
        <div className="border border-red p-6 font-mono text-xs uppercase text-red">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <div className="aspect-[4/5] bg-line animate-pulse" />
              <div className="h-5 bg-line animate-pulse w-2/3" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="border border-line py-20 text-center space-y-6">
          <p className="font-display font-bold uppercase text-3xl tracking-[-0.04em]">
            NO GARMENTS MATCHED
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-ink/60">
            ADJUST YOUR CATEGORY OR SEARCH QUERY
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              handleCategorySelect('All');
            }}
            className="brutal-btn"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              imageUrl={getImageUrl(item.image, 800)}
              formattedPrice={formatPrice(item.price)}
              aspectClass="aspect-[4/5]"
            />
          ))}
        </div>
      )}
    </div>
  );
}
