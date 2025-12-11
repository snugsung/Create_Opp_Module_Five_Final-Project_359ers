import HttpHelper from "../../utils/HttpHelper";
import * as Constants from "../../utils/constants";

/**
 * Utilizes HttpHelper to make a GET request to the (non-paginated) products endpoint. 
 * Filters by department on the backend, then returns the full list so the front end can handle pagination + filters.
 *
 * @param {string} demographic department filter (e.g., "Men", "Women", "Kids", "Pets")
 * @param {*} setProducts sets state for products
 * @param {*} setApiError sets error if response other than 200 is returned
 */
export default async function fetchProducts(
  demographic,
  setProducts,
  setApiError
) {
  // Build payload for GET query params
  const payload = demographic
    ? { department: demographic }
    : null;

  try {
    const response = await HttpHelper(
      Constants.PRODUCTS_ENDPOINT,
      "GET",
      payload
    );

    if (!response.ok) {
      throw new Error(Constants.API_ERROR);
    }

    const data = await response.json();
    // Data is an array of products
    setProducts(Array.isArray(data) ? data : []);
  } catch (e) {
    console.error("Error fetching products:", e);
    setApiError(true);
    setProducts([]);
  }
}
