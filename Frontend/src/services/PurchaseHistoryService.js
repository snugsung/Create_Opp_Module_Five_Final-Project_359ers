import { api } from "../utils/api";
import * as Constants from "../utils/constants";

/**
 * Fetches all purchases for a given user email
 * @param {string} email - User's email address
 * @returns {Promise<Array>} List of purchases
 */
export const getPurchasesByEmail = async (email) => {
  try {
    const purchases = await api.get(`${Constants.PURCHASE_ENDPOINT}?email=${email}`);
    return purchases;
  } catch (error) {
    console.error("Failed to fetch purchase history:", error);
    throw error;
  }
};
