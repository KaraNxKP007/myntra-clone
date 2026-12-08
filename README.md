# Myntra Storefront Clone — React & JSX

A production-structured **Myntra e-commerce storefront clone** built with **React 19** and **Parcel**. Started as a JSX learning exercise and refactored into a modular, component-driven web application.

## Today's Learning (`2026-12-08`)

Key React & frontend engineering concepts practiced in this build:

1. **Production-Grade Folder Architecture**
   - Separated UI by feature domain under `src/components/` (`header/`, `hero/`, `sections/`, `products/`, `bag/`, `footer/`, `common/`) instead of keeping everything in one root script.
   - Isolated static/dynamic catalog datasets under `src/data/`, reusable state hooks under `src/hooks/`, design tokens under `src/styles/`, and formatting helpers under `src/utils/`.
2. **Component Composition & Props**
   - Broke down the storefront into focused, single-responsibility components (`Header`, `MegaMenu`, `HeroBanner`, `DealSection`, `FilterSidebar`, `ProductGrid`, `ProductCard`, `QuickViewModal`, `BagDrawer`, `WishlistDrawer`, `Footer`, `Toast`).
3. **Derived State with `useMemo` & Multi-Criteria Filtering**
   - Combined category selection, brand checkboxes, price ranges, minimum discount thresholds, live search queries, and sorting (`recommended`, `discount`, `price-asc`, `price-desc`, `rating`) cleanly in `App.jsx`.
4. **Persistent Client State via Custom Hooks**
   - Built `useLocalStorage` to persist Shopping Bag items (with size + quantity) and Wishlist selections across browser reloads.
5. **Brand Design System & Resilient Assets**
   - Centralized Myntra palette (`#ff3f6c`, `#282c3f`, `#ff905a`, `#14958f`) in CSS custom properties (`variables.css`) and added `MyntraLogo` using the official Myntra logo with an inline SVG fallback.

## Project Structure

```text
myntra-Project/
├── index.html
├── package.json
└── src/
    ├── App.jsx
    ├── index.jsx
    ├── components/
    │   ├── bag/        (BagDrawer, WishlistDrawer)
    │   ├── common/     (MyntraLogo, Icons, Toast)
    │   ├── footer/     (Footer)
    │   ├── header/     (Header, MegaMenu)
    │   ├── hero/       (HeroBanner)
    │   ├── products/   (FilterSidebar, ProductGrid, ProductCard, QuickViewModal)
    │   └── sections/   (DealSection)
    ├── data/           (banners.js, navigation.js, products.js)
    ├── hooks/          (useLocalStorage.js)
    ├── styles/         (variables.css, global.css)
    └── utils/          (formatters.js)
```

## Getting Started

```bash
npm install
npm start
```

To build for production:

```bash
npm run build
```
