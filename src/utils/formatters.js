/**
 * Formats an integer/number as Indian Rupee currency (e.g., Rs. 1,299).
 */
export function formatPrice(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '₹0';
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Formats rating counts compactly (e.g., 1450 -> 1.5k).
 */
export function formatRatingCount(count) {
  if (!count || count < 1000) return String(count || 0);
  return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
}

/**
 * Computes discounted selling price from MRP and discount percentage.
 */
export function calculateSellingPrice(mrp, discountPercent) {
  return Math.round(mrp * (1 - discountPercent / 100));
}
