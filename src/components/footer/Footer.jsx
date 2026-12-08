import React from 'react';
import { FOOTER_SECTIONS } from '../../data/navigation';
import MyntraLogo from '../common/MyntraLogo';
import './Footer.css';

export default function Footer({ onSelectCategory, onSearchTerm }) {
  const jumpToCatalog = (category) => {
    onSelectCategory(category);
    const catalog = document.getElementById('catalog-section');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4 className="footer-col__heading">ONLINE SHOPPING</h4>
            <ul className="footer-col__list">
              {FOOTER_SECTIONS.onlineShopping.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    className="footer-col__link"
                    onClick={() => jumpToCatalog(link.filterCategory)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <h4 className="footer-col__heading" style={{ marginTop: '22px' }}>
              USEFUL LINKS
            </h4>
            <ul className="footer-col__list">
              {FOOTER_SECTIONS.usefulLinks.map((label) => (
                <li key={label}>
                  <a href="#catalog-section" className="footer-col__link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-col__heading">CUSTOMER POLICIES</h4>
            <ul className="footer-col__list">
              {FOOTER_SECTIONS.customerPolicies.map((label) => (
                <li key={label}>
                  <a href="#catalog-section" className="footer-col__link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-col__heading">EXPERIENCE MYNTRA APP ON MOBILE</h4>
            <div className="footer-badges">
              <span className="app-badge">GET IT ON GOOGLE PLAY</span>
              <span className="app-badge">DOWNLOAD ON APP STORE</span>
            </div>

            <h4 className="footer-col__heading">KEEP IN TOUCH</h4>
            <p style={{ fontSize: '13px' }}>
              Instagram • YouTube • X • Facebook
            </p>
          </div>

          <div className="footer-promises">
            <div className="promise-item">
              <span className="promise-item__badge">100%</span>
              <p>
                <strong>100% ORIGINAL</strong> guarantee for all products at
                myntra.com
              </p>
            </div>
            <div className="promise-item">
              <span className="promise-item__badge">14D</span>
              <p>
                <strong>Return within 14 days</strong> of receiving your order
              </p>
            </div>
          </div>
        </div>

        <div className="footer-popular">
          <h4 className="footer-col__heading">POPULAR SEARCHES</h4>
          <div className="footer-popular__links">
            {FOOTER_SECTIONS.popularSearches.map((term, idx) => (
              <React.Fragment key={term}>
                <button
                  type="button"
                  className="footer-popular__btn"
                  onClick={() => {
                    onSelectCategory('All');
                    onSearchTerm(term.split(' ')[0]);
                    const catalog = document.getElementById('catalog-section');
                    if (catalog) {
                      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  {term}
                </button>
                {idx < FOOTER_SECTIONS.popularSearches.length - 1 && ' | '}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom__brand">
            <MyntraLogo height={24} />
            <span>In case of any concern, Contact Us</span>
          </div>
          <span>© 2026 Myntra Storefront Clone. Built with React.</span>
        </div>
      </div>
    </footer>
  );
}
