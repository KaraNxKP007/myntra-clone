import React, { useState, useEffect } from 'react';
import { HERO_BANNERS, BANK_OFFERS } from '../../data/banners';
import { ChevronIcon } from '../common/Icons';
import './HeroBanner.css';

export default function HeroBanner({ onSelectCategory, onShowToast }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_BANNERS[activeIndex];

  const handleCta = () => {
    onSelectCategory(current.targetCategory);
    const catalog = document.getElementById('catalog-section');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyCode = (code) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    onShowToast(`Coupon code ${code} copied to clipboard`);
  };

  return (
    <section className="hero-section container" aria-label="Featured Offers">
      <div className="hero-carousel">
        <div className="hero-slide">
          <img
            src={current.image}
            alt={current.title}
            className="hero-slide__img"
          />
          <div
            className="hero-slide__overlay"
            style={{ background: current.gradient }}
          >
            <span className="hero-slide__eyebrow">{current.eyebrow}</span>
            <h1 className="hero-slide__title">{current.title}</h1>
            <p className="hero-slide__subtitle">{current.subtitle}</p>
            <div className="hero-slide__footer">
              <button
                type="button"
                className="hero-slide__cta"
                onClick={handleCta}
              >
                {current.ctaLabel}
              </button>
              <span className="hero-slide__badge">{current.badge}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="hero-carousel__arrow hero-carousel__arrow--prev"
          onClick={() =>
            setActiveIndex(
              (prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length
            )
          }
          aria-label="Previous slide"
        >
          <ChevronIcon size={18} direction="left" />
        </button>

        <button
          type="button"
          className="hero-carousel__arrow hero-carousel__arrow--next"
          onClick={() =>
            setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length)
          }
          aria-label="Next slide"
        >
          <ChevronIcon size={18} direction="right" />
        </button>

        <div className="hero-carousel__dots">
          {HERO_BANNERS.map((banner, idx) => (
            <button
              key={banner.id}
              type="button"
              className={`hero-carousel__dot ${
                idx === activeIndex ? 'hero-carousel__dot--active' : ''
              }`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="bank-strip">
        {BANK_OFFERS.map((offer) => (
          <button
            key={offer.code}
            type="button"
            className="bank-card"
            onClick={() => handleCopyCode(offer.code)}
          >
            <div className="bank-card__top">
              <span className="bank-card__title">{offer.title}</span>
              <span className="bank-card__code">{offer.code}</span>
            </div>
            <span className="bank-card__desc">{offer.desc}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
