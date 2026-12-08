import React from 'react';
import { MEDAL_DEALS, CATEGORY_SPOTLIGHTS } from '../../data/banners';
import './DealSection.css';

export default function DealSection({ onSelectCategory }) {
  const jumpToCatalog = (category) => {
    onSelectCategory(category);
    const catalog = document.getElementById('catalog-section');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="container">
      <section className="deal-section" aria-label="Medal Worthy Brands">
        <h2 className="deal-section__heading">MEDAL WORTHY BRANDS TO BAG</h2>
        <div className="medal-grid">
          {MEDAL_DEALS.map((deal) => (
            <button
              key={deal.id}
              type="button"
              className="medal-card"
              onClick={() => jumpToCatalog(deal.targetCategory)}
            >
              <div className="medal-card__img-wrap">
                <img
                  src={deal.image}
                  alt={deal.categoryLabel}
                  className="medal-card__img"
                  loading="lazy"
                />
              </div>
              <div className="medal-card__info">
                <div className="medal-card__brand">{deal.brand}</div>
                <div className="medal-card__offer">{deal.offer}</div>
                <div className="medal-card__label">{deal.categoryLabel}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="deal-section" aria-label="Shop By Category">
        <h2 className="deal-section__heading">SHOP BY CATEGORY</h2>
        <div className="category-spotlight-grid">
          {CATEGORY_SPOTLIGHTS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="spotlight-card"
              onClick={() => jumpToCatalog(cat.targetCategory)}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="spotlight-card__img"
                loading="lazy"
              />
              <div className="spotlight-card__overlay">
                <div className="spotlight-card__title">{cat.title}</div>
                <div className="spotlight-card__discount">{cat.discount}</div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
