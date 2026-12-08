import React from 'react';
import { formatPrice } from '../../utils/formatters';
import { CloseIcon } from '../common/Icons';
import './BagDrawer.css';
import './WishlistDrawer.css';

export default function WishlistDrawer({
  isOpen,
  items,
  onClose,
  onMoveToBag,
  onRemove,
}) {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-header__title">MY WISHLIST ({items.length})</h2>
          <button
            type="button"
            className="drawer-header__close"
            onClick={onClose}
            aria-label="Close wishlist"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p className="drawer-empty__title">Your wishlist is empty</p>
            <p>Save your favorite styles here to revisit or move to bag anytime.</p>
            <button
              type="button"
              className="drawer-empty__btn"
              onClick={onClose}
            >
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <div className="drawer-body">
            {items.map((product) => (
              <div className="wishlist-card" key={product.id}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="wishlist-card__img"
                />
                <div className="wishlist-card__info">
                  <div className="wishlist-card__brand">{product.brand}</div>
                  <p className="wishlist-card__title">{product.title}</p>
                  <div className="wishlist-card__price-row">
                    <span className="wishlist-card__price">
                      {formatPrice(product.price)}
                    </span>
                    <span className="wishlist-card__mrp">
                      {formatPrice(product.mrp)}
                    </span>
                  </div>
                  <div className="wishlist-card__actions">
                    <button
                      type="button"
                      className="wishlist-card__move-btn"
                      onClick={() => onMoveToBag(product)}
                    >
                      MOVE TO BAG
                    </button>
                    <button
                      type="button"
                      className="wishlist-card__remove-btn"
                      onClick={() => onRemove(product)}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
