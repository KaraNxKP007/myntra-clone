import React from 'react';
import FilterSidebar from './FilterSidebar';
import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid({
  products,
  activeCategory,
  onSelectCategory,
  selectedBrands,
  availableBrands,
  onToggleBrand,
  priceRangeId,
  onSelectPriceRange,
  minDiscount,
  onSelectDiscount,
  sortBy,
  onSortChange,
  onClearFilters,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
  onQuickView,
}) {
  const headingLabel =
    activeCategory === 'All' ? 'Trending Styles & Best Sellers' : `${activeCategory} Collection`;

  return (
    <section id="catalog-section" className="catalog-section container">
      <div className="catalog-topbar">
        <div className="catalog-topbar__meta">
          <h2 className="catalog-topbar__title">{headingLabel}</h2>
          <span className="catalog-topbar__count">- {products.length} items</span>
        </div>

        <label className="catalog-sort">
          <span className="catalog-sort__label">Sort by :</span>
          <select
            className="catalog-sort__select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="discount">Better Discount</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </label>
      </div>

      <div className="catalog-layout">
        <FilterSidebar
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
          selectedBrands={selectedBrands}
          availableBrands={availableBrands}
          onToggleBrand={onToggleBrand}
          priceRangeId={priceRangeId}
          onSelectPriceRange={onSelectPriceRange}
          minDiscount={minDiscount}
          onSelectDiscount={onSelectDiscount}
          onClearFilters={onClearFilters}
        />

        <div className="catalog-main">
          {products.length === 0 ? (
            <div className="catalog-empty">
              <p className="catalog-empty__title">No matching products found</p>
              <p>Try clearing some filters or searching for another brand or style.</p>
              <button
                type="button"
                className="catalog-empty__btn"
                onClick={onClearFilters}
              >
                RESET ALL FILTERS
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToBag={onAddToBag}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
