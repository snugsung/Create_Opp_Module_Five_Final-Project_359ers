/**
 * converts a price to a formatted string
 * @param {number} price
 * @returns {string} formatted price
 */
export const toPrice = (price) =>  {
  const safe = Number(price) || 0;
  return `$${safe.toFixed(2)}`;
};

/**
 * Gets the subtotal of an order
 * @param {Object []} cartItems
 * @returns Number
 */
export const getSubtotal = (cartItems) => {
  if (cartItems.length) {
    return toPrice(
      cartItems.reduce((acc, item) => {
        const price = item.price ?? 79.99;   
        return acc + item.quantity * price;
      }, 0)
    );
  }
  throw new Error("No products found.");
};
