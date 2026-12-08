import React, { useState, useEffect } from 'react';
import { formatPrice, formatRatingCount } from '../../utils/formatters';
import { BagIcon, CloseIcon, HeartIcon, StarIcon } from '../common/Icons';
import './QuickViewModal.css';

export default function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}) {
  const [selectedSize, setSelectedSize] = useState(
    product ? product.sizes[0] : ''
  );

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="quick-view-modal__close"
          onClick={onClose}
          aria-label="Close product preview"
        >
          <CloseIcon size={18} />
        </button>

        <div className="quick-view-modal__img-wrap">
          <img
            src={product.image}
            alt={`${product.brand} ${product.title}`}
            className="quick-view-modal__img"
          />
        </div>

        <div className="quick-view-modal__content">
          <div>
            <h2 className="quick-view-modal__brand">{product.brand}</h2>
            <p className="quick-view-modal__title">{product.title}</p>
          </div>

          <div className="quick-view-modal__rating">
            <span>{product.rating}</span>
            <StarIcon size={13} />
            <span>| {formatRatingCount(product.ratingCount)} Ratings</span>
          </div>

          <div className="quick-view-modal__pricing">
            <span className="quick-view-modal__price">
              {formatPrice(product.price)}
            </span>
            <span className="quick-view-modal__mrp">
              MRP {formatPrice(product.mrp)}
            </span>
            <span className="quick-view-modal__discount">
              ({product.discount}% OFF)
            </span>
          </div>
          <span className="quick-view-modal__tax">inclusive of all taxes</span>

          <div className="quick-view-modal__sizes-label">SELECT SIZE</div>
          <div className="quick-view-modal__sizes">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-pill ${
                  selectedSize === size ? 'size-pill--selected' : ''
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <p className="quick-view-modal__desc">{product.description}</p>

          <div className="quick-view-modal__actions">
            <button
              type="button"
              className="quick-view-modal__bag-btn"
              onClick={() => {
                onAddToBag(product, selectedSize);
                onClose();
              }}
            >
              <BagIcon size={17} />
              <span>ADD TO BAG</span>
            </button>
            <button
              type="button"
              className="quick-view-modal__wish-btn"
              onClick={() => onToggleWishlist(product)}
            >
              <HeartIcon size={17} filled={isWishlisted} />
              <span>{isWishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
