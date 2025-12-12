/**
 * converts a price to a formatted string
 * @param {number} price
 * @returns {string} formatted price
 */
export const toPrice = (price) => {
  const safe = Number(price) || 0;
  return `$${safe.toFixed(2)}`;
};

/**
 * Gets the subtotal of an order
 * @param {Object []} cartItems
 * @returns String
 */
export const getSubtotal = (cartItems) => {
  if (cartItems && cartItems.length) {
    return toPrice(
      cartItems.reduce((acc, item) => {
        const price = item.price ?? 79.99;
        return acc + item.quantity * price;
      }, 0)
    );
  }
  return toPrice(0);
};

/**
 * Gets the subtotal as a raw number (without formatting)
 * @param {Object []} cartItems
 * @returns Number
 */
export const getSubtotalRaw = (cartItems) => {
  if (cartItems && cartItems.length) {
    return cartItems.reduce((acc, item) => {
      const price = item.price ?? 79.99;
      return acc + item.quantity * price;
    }, 0);
  }
  return 0;
};

/**
 * Calculates sales tax (currently hardcoded at 4.5%)
 * @param {Object []} cartItems
 * @returns String
 */
export const getSalesTax = (cartItems, taxState) => {
  const TAX_RATES = {
    "Alabama": 0.07,
    "Alaska": 0.00,
    "Arizona": 0.0560,
    "Arkansas": 0.0650,
    "California": 0.0600,
    "Colorado": 0.0290,
    "Connecticut": 0.0635,
    "Delaware": 0.00,
    "Florida": 0.06,
    "Georgia": 0.04,
    "Hawaii": 0.04,
    "Idaho": 0.06,
    "Illinois": 0.0625,
    "Indiana": 0.07,
    "Iowa": 0.06,
    "Kansas": 0.0650,
    "Kentucky": 0.06,
    "Louisiana": 0.0445,
    "Maine": 0.0550,
    "Maryland": 0.06,
    "Massachusetts": 0.0560,
    "Michigan": 0.06,
    "Minnesota": 0.0688,
    "Mississippi": 0.07,
    "Missouri": 0.0423,
    "Montana": 0.00,
    "Nebraska": 0.0550,
    "Nevada": 0.0460,
    "New Hampshire": 0.00,
    "New Jersey": 0.0663,
    "New Mexico": 0.0513,
    "New York": 0.04,
    "North Carolina": 0.0475,
    "North Dakota": 0.05,
    "Ohio": 0.0575,
    "Oklahoma": 0.0450,
    "Oregon": 0.00,
    "Pennsylvania": 0.06,
    "Rhode Island": 0.07,
    "South Carolina": 0.06,
    "South Dakota": 0.0450,
    "Tennessee": 0.07,
    "Texas": 0.0625,
    "Utah": 0.0470,
    "Vermont": 0.06,
    "Virginia": 0.0430,
    "Washington": 0.0650,
    "Washington, DC": 0.0600,
    "West Virginia": 0.06,
    "Wisconsin": 0.05,
    "Wyoming": 0.04
  };
  const subtotal = getSubtotalRaw(cartItems);
  return toPrice(subtotal * TAX_RATES[taxState]);
};

/**
 * Gets the total including tax
 * @param {Object []} cartItems
 * @returns String
 */
export const getTotal = (cartItems) => {
  const TAX_RATE = 0.045; // 4.5% hardcoded for now
  const subtotal = getSubtotalRaw(cartItems);
  const total = subtotal + (subtotal * TAX_RATE);
  return toPrice(total);
};
