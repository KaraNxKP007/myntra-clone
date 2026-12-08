import React, { useState, useMemo, useRef, useCallback } from 'react';
import { PRODUCTS, PRICE_RANGES } from './data/products';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/header/Header';
import HeroBanner from './components/hero/HeroBanner';
import DealSection from './components/sections/DealSection';
import ProductGrid from './components/products/ProductGrid';
import QuickViewModal from './components/products/QuickViewModal';
import BagDrawer from './components/bag/BagDrawer';
import WishlistDrawer from './components/bag/WishlistDrawer';
import Footer from './components/footer/Footer';
import Toast from './components/common/Toast';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [minDiscount, setMinDiscount] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');

  const [bagItems, setBagItems] = useLocalStorage('myntra_bag_v1', []);
  const [wishlistIds, setWishlistIds] = useLocalStorage('myntra_wishlist_v1', []);

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  const availableBrands = useMemo(() => {
    const scoped =
      activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);
    return Array.from(new Set(scoped.map((p) => p.brand))).sort();
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const priceRange =
      PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];

    const matched = PRODUCTS.filter((product) => {
      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }
      if (
        selectedBrands.length > 0 &&
        !selectedBrands.includes(product.brand)
      ) {
        return false;
      }
      if (product.price < priceRange.min || product.price > priceRange.max) {
        return false;
      }
      if (product.discount < minDiscount) {
        return false;
      }
      if (query) {
        const haystack =
          `${product.brand} ${product.title} ${product.category} ${product.subCategory}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      sorted.sort((a, b) => b.discount - a.discount);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [
    activeCategory,
    selectedBrands,
    priceRangeId,
    minDiscount,
    searchQuery,
    sortBy,
  ]);

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    setSelectedBrands([]);
  };

  const handleToggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleClearFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setSelectedBrands([]);
    setPriceRangeId('all');
    setMinDiscount(0);
    setSortBy('recommended');
  };

  const handleToggleWishlist = (product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`Removed ${product.brand} from Wishlist`);
        return prev.filter((id) => id !== product.id);
      }
      showToast(`Added ${product.brand} to Wishlist`);
      return [...prev, product.id];
    });
  };

  const handleAddToBag = (product, size) => {
    const chosenSize = size || product.sizes[0];
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === chosenSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: updated[existingIndex].qty + 1,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          brand: product.brand,
          title: product.title,
          price: product.price,
          mrp: product.mrp,
          discount: product.discount,
          image: product.image,
          size: chosenSize,
          qty: 1,
        },
      ];
    });
    showToast(`Added ${product.brand} (${chosenSize}) to Bag`);
  };

  const handleUpdateBagQty = (productId, size, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromBag(productId, size);
      return;
    }
    setBagItems((prev) =>
      prev.map((item) =>
        item.id === productId && item.size === size
          ? { ...item, qty: newQty }
          : item
      )
    );
  };

  const handleRemoveFromBag = (productId, size) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.id === productId && item.size === size))
    );
    showToast('Item removed from Bag');
  };

  const handleMoveToBag = (product) => {
    handleAddToBag(product, product.sizes[0]);
    setWishlistIds((prev) => prev.filter((id) => id !== product.id));
  };

  const handlePlaceOrder = () => {
    setBagItems([]);
    setIsBagOpen(false);
    showToast('Order placed successfully! Thank you for shopping on Myntra.');
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);
  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  return (
    <div className="app-shell">
      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        bagCount={bagCount}
        wishlistCount={wishlistProducts.length}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onResetAll={() => {
          handleClearFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onShowToast={showToast}
      />

      <main>
        {!searchQuery && activeCategory === 'All' && (
          <>
            <HeroBanner
              onSelectCategory={handleSelectCategory}
              onShowToast={showToast}
            />
            <DealSection onSelectCategory={handleSelectCategory} />
          </>
        )}

        <ProductGrid
          products={filteredProducts}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          selectedBrands={selectedBrands}
          availableBrands={availableBrands}
          onToggleBrand={handleToggleBrand}
          priceRangeId={priceRangeId}
          onSelectPriceRange={setPriceRangeId}
          minDiscount={minDiscount}
          onSelectDiscount={setMinDiscount}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onClearFilters={handleClearFilters}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
          onQuickView={setQuickViewProduct}
        />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onSearchTerm={setSearchQuery}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateBagQty}
        onRemoveItem={handleRemoveFromBag}
        onPlaceOrder={handlePlaceOrder}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        items={wishlistProducts}
        onClose={() => setIsWishlistOpen(false)}
        onMoveToBag={handleMoveToBag}
        onRemove={handleToggleWishlist}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
