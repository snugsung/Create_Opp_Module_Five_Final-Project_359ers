import HttpHelper from "../../utils/HttpHelper";
import * as Constants from "../../utils/constants";

/**
 *
 * @name fetchProducts
 * @description Utilizes HttpHelper to make a get request to an API
 * @param {*} setProducts sets state for products
 * @param {*} setApiError sets error if response other than 200 is returned
 * @returns sets state for products if 200 response, else sets state for apiError
 */
<<<<<<< HEAD
export default async function fetchProducts(setProducts, setApiError, params) {
  await HttpHelper(Constants.RUNNING_SHORTS_ENDPOINT, 'GET', params)
=======
export default async function fetchProducts(setProducts, setApiError) {
  await HttpHelper(Constants.PRODUCTS_ENDPOINT, "GET")
>>>>>>> new_products
    .then((response) => {
      if (response.ok) {
        return response.json();
      }
      throw new Error(Constants.API_ERROR);
    })
    .then(setProducts)
    .catch(() => {
      setApiError(true);
    });
}
