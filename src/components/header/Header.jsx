import React, { useState } from 'react';
import { NAV_CATEGORIES } from '../../data/navigation';
import MyntraLogo from '../common/MyntraLogo';
import { BagIcon, HeartIcon, SearchIcon, UserIcon } from '../common/Icons';
import MegaMenu from './MegaMenu';
import './Header.css';

const CATEGORY_MAP = {
  MEN: 'Men',
  WOMEN: 'Women',
  KIDS: 'Kids',
  'HOME & LIVING': 'Home & Living',
  BEAUTY: 'Beauty',
  STUDIO: 'All',
};

export default function Header({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  bagCount,
  wishlistCount,
  onOpenBag,
  onOpenWishlist,
  onResetAll,
  onShowToast,
}) {
  const [hoveredNav, setHoveredNav] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  const handleNavClick = (navLabel) => {
    const mapped = CATEGORY_MAP[navLabel] || 'All';
    onSelectCategory(mapped);
    setHoveredNav(null);
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMegaMenuItem = (navLabel, item) => {
    const mapped = CATEGORY_MAP[navLabel] || 'All';
    onSelectCategory(mapped);
    onSearchChange(item.split(' ')[0]);
    setHoveredNav(null);
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className="site-header"
      onMouseLeave={() => setHoveredNav(null)}
    >
      <div className="site-header__bar">
        <div className="site-header__left">
          <button
            type="button"
            className="site-header__logo-btn"
            onClick={onResetAll}
            title="Myntra Home"
          >
            <MyntraLogo height={36} />
          </button>

          <nav className="site-nav" aria-label="Primary Categories">
            {NAV_CATEGORIES.map((cat) => {
              const isSelected = CATEGORY_MAP[cat.label] === activeCategory && activeCategory !== 'All';
              return (
                <div
                  key={cat.id}
                  className="site-nav__item"
                  onMouseEnter={() => setHoveredNav(cat)}
                >
                  <button
                    type="button"
                    className={`site-nav__btn ${isSelected ? 'site-nav__btn--active' : ''}`}
                    style={{ '--nav-accent': cat.accentColor }}
                    onClick={() => handleNavClick(cat.label)}
                  >
                    {cat.label}
                    {cat.badge && <span className="site-nav__badge">{cat.badge}</span>}
                  </button>
                </div>
              );
            })}
          </nav>
        </div>

        <div className="site-header__search" role="search">
          <span className="site-header__search-icon">
            <SearchIcon size={17} />
          </span>
          <input
            type="text"
            className="site-header__search-input"
            placeholder="Search for products, brands and more"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search for products, brands and more"
          />
          {searchQuery && (
            <button
              type="button"
              className="site-header__search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="site-header__actions">
          <div
            className="header-action"
            onMouseEnter={() => setShowProfile(true)}
            onMouseLeave={() => setShowProfile(false)}
          >
            <button
              type="button"
              className="header-action"
              onClick={() => setShowProfile((prev) => !prev)}
            >
              <UserIcon size={20} />
              <span>Profile</span>
            </button>
            {showProfile && (
              <div className="profile-popover">
                <p className="profile-popover__title">Welcome, Fashionista</p>
                <p className="profile-popover__sub">
                  Access orders, Myntra Insider rewards & saved addresses.
                </p>
                <button
                  type="button"
                  className="profile-popover__cta"
                  onClick={() => {
                    setShowProfile(false);
                    onShowToast('Signed in as Guest Shopper • Insider Tier Active');
                  }}
                >
                  INSIDER PROFILE
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="header-action"
            onClick={onOpenWishlist}
            aria-label="Open Wishlist"
          >
            <HeartIcon size={20} />
            <span>Wishlist</span>
            {wishlistCount > 0 && (
              <span className="header-action__count">{wishlistCount}</span>
            )}
          </button>

          <button
            type="button"
            className="header-action"
            onClick={onOpenBag}
            aria-label="Open Shopping Bag"
          >
            <BagIcon size={20} />
            <span>Bag</span>
            {bagCount > 0 && (
              <span className="header-action__count">{bagCount}</span>
            )}
          </button>
        </div>
      </div>

      <MegaMenu
        category={hoveredNav}
        onSelectItem={handleMegaMenuItem}
        onClose={() => setHoveredNav(null)}
      />
    </header>
  );
}
