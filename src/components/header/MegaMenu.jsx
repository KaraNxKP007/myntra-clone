import React from 'react';
import './MegaMenu.css';

export default function MegaMenu({ category, onSelectItem, onClose }) {
  if (!category) return null;

  return (
    <div className="mega-menu" onMouseLeave={onClose}>
      <div className="mega-menu__inner">
        {category.columns.map((column) => (
          <div className="mega-menu__column" key={column.heading}>
            <h4
              className="mega-menu__heading"
              style={{ color: category.accentColor }}
            >
              {column.heading}
            </h4>
            <ul className="mega-menu__list">
              {column.items.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="mega-menu__item-btn"
                    onClick={() => onSelectItem(category.label, item)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
