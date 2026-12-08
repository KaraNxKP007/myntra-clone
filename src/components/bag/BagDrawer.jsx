import React from 'react';
import { formatPrice } from '../../utils/formatters';
import { CloseIcon, TrashIcon } from '../common/Icons';
import './BagDrawer.css';

export default function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}) {
  if (!isOpen) return null;

  const totalMrp = items.reduce((sum, item) => sum + item.mrp * item.qty, 0);
  const totalSelling = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalSavings = totalMrp - totalSelling;
  const convenienceFee = totalSelling >= 799 || items.length === 0 ? 0 : 99;
  const grandTotal = totalSelling + convenienceFee;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-header__title">
            SHOPPING BAG ({items.reduce((sum, i) => sum + i.qty, 0)})
          </h2>
          <button
            type="button"
            className="drawer-header__close"
            onClick={onClose}
            aria-label="Close bag"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p className="drawer-empty__title">Hey, it feels so light!</p>
            <p>There is nothing in your bag. Let&apos;s add some fresh styles.</p>
            <button
              type="button"
              className="drawer-empty__btn"
              onClick={onClose}
            >
              EXPLORE CATALOG
            </button>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              {items.map((item) => (
                <div className="bag-item" key={`${item.id}-${item.size}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="bag-item__img"
                  />
                  <div className="bag-item__info">
                    <div className="bag-item__top">
                      <span className="bag-item__brand">{item.brand}</span>
                      <button
                        type="button"
                        className="bag-item__remove"
                        onClick={() => onRemoveItem(item.id, item.size)}
                        aria-label="Remove item"
                      >
                        <TrashIcon size={15} />
                      </button>
                    </div>
                    <p className="bag-item__title">{item.title}</p>

                    <div className="bag-item__controls">
                      <span className="bag-item__size">Size: {item.size}</span>
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() =>
                            onUpdateQty(item.id, item.size, item.qty - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="qty-stepper__val">{item.qty}</span>
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() =>
                            onUpdateQty(item.id, item.size, item.qty + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="bag-item__pricing">
                      <span className="bag-item__price">
                        {formatPrice(item.price * item.qty)}
                      </span>
                      <span className="bag-item__mrp">
                        {formatPrice(item.mrp * item.qty)}
                      </span>
                      <span className="bag-item__disc">{item.discount}% OFF</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bag-summary">
              <div className="bag-summary__heading">
                PRICE DETAILS ({items.length} {items.length === 1 ? 'Item' : 'Items'})
              </div>
              <div className="bag-summary__row">
                <span>Total MRP</span>
                <span>{formatPrice(totalMrp)}</span>
              </div>
              <div className="bag-summary__row bag-summary__row--savings">
                <span>Discount on MRP</span>
                <span>-{formatPrice(totalSavings)}</span>
              </div>
              <div className="bag-summary__row">
                <span>Convenience Fee</span>
                <span>
                  {convenienceFee === 0 ? 'FREE' : formatPrice(convenienceFee)}
                </span>
              </div>
              <div className="bag-summary__total">
                <span>Total Amount</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
              <button
                type="button"
                className="bag-summary__checkout"
                onClick={onPlaceOrder}
              >
                PLACE ORDER
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
