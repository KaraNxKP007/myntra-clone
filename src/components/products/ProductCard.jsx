import React from 'react';
import { formatPrice, formatRatingCount } from '../../utils/formatters';
import { HeartIcon, StarIcon } from '../common/Icons';
import './ProductCard.css';

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onQuickView,
}) {
  return (
    <article className="product-card">
      <div
        className="product-card__media"
        onClick={() => onQuickView(product)}
      >
        <img
          src={product.image}
          alt={`${product.brand} ${product.title}`}
          className="product-card__img"
          loading="lazy"
        />

        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}

        <div className="product-card__rating">
          <span>{product.rating}</span>
          <StarIcon size={11} />
          <span className="product-card__rating-sep">|</span>
          <span>{formatRatingCount(product.ratingCount)}</span>
        </div>

        <div
          className="product-card__hover-bar"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className={`product-card__wishlist-btn ${
              isWishlisted ? 'product-card__wishlist-btn--saved' : ''
            }`}
            onClick={() => onToggleWishlist(product)}
          >
            <HeartIcon size={14} filled={isWishlisted} />
            <span>{isWishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
          </button>
          <div className="product-card__sizes">
            Sizes: {product.sizes.join(', ')}
          </div>
        </div>
      </div>

      <div className="product-card__body">
        <div className="product-card__brand-row">
          <h3 className="product-card__brand">{product.brand}</h3>
          <button
            type="button"
            className="product-card__quick-heart"
            onClick={() => onToggleWishlist(product)}
            aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <HeartIcon size={16} filled={isWishlisted} />
          </button>
        </div>

        <p
          className="product-card__title"
          onClick={() => onQuickView(product)}
          style={{ cursor: 'pointer' }}
        >
          {product.title}
        </p>

        <div className="product-card__price-row">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <span className="product-card__mrp">{formatPrice(product.mrp)}</span>
          <span className="product-card__discount">({product.discount}% OFF)</span>
        </div>

        <button
          type="button"
          className="product-card__add-btn"
          onClick={() => onAddToBag(product, product.sizes[0])}
        >
          ADD TO BAG
        </button>
      </div>
    </article>
  );
}
