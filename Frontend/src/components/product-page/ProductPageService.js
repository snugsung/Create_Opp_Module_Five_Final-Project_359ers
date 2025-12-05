import HttpHelper from "../../utils/HttpHelper";
import * as Constants from "../../utils/constants";

/**
 *
 * @name fetchProducts
 * @description Utilizes HttpHelper to make a GET request to a paginated products endpoint
 * @param {number} page zero-based page index (0 = first page)
 * @param {number} size number of products per page
 * @param {string} demographic department filter (e.g., "Men", "Women", "Kids")
 * @param {*} setProducts sets state for products
 * @param {*} setApiError sets error if response other than 200 is returned
 * @param {*} setPageMetadata sets pagination info (total pages, total elements, etc.)
 * @returns sets state for products if 200 response, else sets state for apiError
 */
export default async function fetchProducts(
  page,
  size,
  demographic,
  setProducts,
  setApiError,
  setPageMetadata
) {
  let url = `${Constants.PRODUCTS_ENDPOINT}/paged?page=${page}&size=${size}`;

  // backend field is "department", route param is "demographic"
  if (demographic) {
    url += `&department=${encodeURIComponent(demographic)}`;
  }

  await HttpHelper(url, "GET")
    .then((response) => {
      if (response.ok) {
        return response.json();
      }
      throw new Error(Constants.API_ERROR);
    })
    .then((data) => {
      // data.content is the current page of products
      setProducts(data.content);

      if (setPageMetadata) {
        setPageMetadata({
          totalPages: data.totalPages,
          totalElements: data.totalElements,
          pageSize: data.size,
          pageNumber: data.number,
        });
      }
    })
    .catch(() => {
      setApiError(true);
    });
}
