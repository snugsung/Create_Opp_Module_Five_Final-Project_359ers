import HttpHelper from "../../utils/HttpHelper";
import * as Constants from "../../utils/constants";
import { redirectToError } from "../../utils/errorRedirect";

/**
 * Utilizes HttpHelper to make a GET request to the (non-paginated) products endpoint.
 * Filters by department on the backend, then returns the full list so the front end can handle pagination + filters.
 *
 * @param {string} demographic department filter (e.g., "Men", "Women", "Kids", "Pets")
 * @param {*} setProducts sets state for products
 * @param {*} setApiError sets error if response other than 200 is returned
 * @param {*} navigate react-router navigate function used to redirect to the ErrorPage
 */
export default async function fetchProducts(
  demographic,
  setProducts,
  setApiError,
  navigate
) {
  // Build payload for GET query params
  const payload = demographic ? { department: demographic } : null;

  try {
    const response = await HttpHelper(Constants.PRODUCTS_ENDPOINT, "GET", payload);

    // Redirect to the ErrorPage if the API returns a non-OK HTTP status
    if (!response.ok) {
      redirectToError(navigate, response);
      return;
    }

    const data = await response.json();
    // Data is an array of products
    setProducts(Array.isArray(data) ? data : []);
  } catch (e) {
    console.error("Error fetching products:", e);

    // Redirect to the ErrorPage for network failures (backend down) or unexpected errors
    redirectToError(navigate, e);

    // Keep local state consistent if the component is still mounted
    setApiError(true);
    setProducts([]);
  }
}
