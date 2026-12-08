import React from 'react';
import {
  FILTER_CATEGORIES,
  PRICE_RANGES,
  DISCOUNT_OPTIONS,
} from '../../data/products';
import './FilterSidebar.css';

export default function FilterSidebar({
  activeCategory,
  onSelectCategory,
  selectedBrands,
  availableBrands,
  onToggleBrand,
  priceRangeId,
  onSelectPriceRange,
  minDiscount,
  onSelectDiscount,
  onClearFilters,
}) {
  const hasActiveFilters =
    activeCategory !== 'All' ||
    selectedBrands.length > 0 ||
    priceRangeId !== 'all' ||
    minDiscount > 0;

  return (
    <aside className="filter-sidebar" aria-label="Product Filters">
      <div className="filter-sidebar__header">
        <span className="filter-sidebar__title">FILTERS</span>
        {hasActiveFilters && (
          <button
            type="button"
            className="filter-sidebar__clear"
            onClick={onClearFilters}
          >
            CLEAR ALL
          </button>
        )}
      </div>

      <div className="filter-group">
        <h3 className="filter-group__heading">Categories</h3>
        <div className="filter-list">
          {FILTER_CATEGORIES.map((category) => (
            <label key={category} className="filter-option">
              <input
                type="radio"
                name="category-filter"
                checked={activeCategory === category}
                onChange={() => onSelectCategory(category)}
              />
              <span
                className={
                  activeCategory === category ? 'filter-option__label--active' : ''
                }
              >
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3 className="filter-group__heading">Brands</h3>
        <div className="filter-list">
          {availableBrands.map((brand) => {
            const isChecked = selectedBrands.includes(brand);
            return (
              <label key={brand} className="filter-option">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleBrand(brand)}
                />
                <span className={isChecked ? 'filter-option__label--active' : ''}>
                  {brand}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <h3 className="filter-group__heading">Price</h3>
        <div className="filter-list">
          {PRICE_RANGES.map((range) => (
            <label key={range.id} className="filter-option">
              <input
                type="radio"
                name="price-filter"
                checked={priceRangeId === range.id}
                onChange={() => onSelectPriceRange(range.id)}
              />
              <span
                className={
                  priceRangeId === range.id ? 'filter-option__label--active' : ''
                }
              >
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3 className="filter-group__heading">Discount Range</h3>
        <div className="filter-list">
          {DISCOUNT_OPTIONS.map((opt) => (
            <label key={opt.value} className="filter-option">
              <input
                type="radio"
                name="discount-filter"
                checked={minDiscount === opt.value}
                onChange={() => onSelectDiscount(opt.value)}
              />
              <span
                className={
                  minDiscount === opt.value ? 'filter-option__label--active' : ''
                }
              >
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
