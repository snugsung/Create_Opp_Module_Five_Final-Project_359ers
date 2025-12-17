import HttpHelper from "../../utils/HttpHelper";
import * as Constants from "../../utils/constants";

/**
 *
 * @name makePurchase
 * @description sends a purchase request
 * @param {*} products items to purchase
 * @param {*} deliveryAddress delivery address
 * @param {*} billingAddress billing address
 * @param {*} creditCard credit card information
 * @returns payment confirmation response
 */
export default async function makePurchase(
  products,
  deliveryAddress,
  billingAddress,
  creditCard
) {
  try {
    const response = await HttpHelper(Constants.PURCHASE_ENDPOINT, "POST", {
      products,
      deliveryAddress,
      billingAddress,
      creditCard,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Purchase failed: ${response.status} - ${errorText}`);
    }

    // Backend returns NO_CONTENT (204), no need to parse JSON
    return { success: true };
  } catch (error) {
    /* eslint-disable no-console */
    console.error("Failed to purchase:", error);
    /* eslint-enable no-console */
    throw error; // Re-throw so CheckoutPage can handle it
  }
}
