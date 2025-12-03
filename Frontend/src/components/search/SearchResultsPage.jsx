import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../product-card/ProductCard";
import * as Constants from "../../utils/constants";
import HttpHelper from "../../utils/HttpHelper";
import styles from "../product-page/ProductPage.module.css";

/**
 * @name SearchResultsPage
 * @description Fetches all products and filters them by a search term
 * @return component
 */
const SearchResultsPage = () => {
  const { search } = useLocation();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const rawTerm = params.get("term") || "";
  const searchTerm = rawTerm.trim();

  const [products, setProducts] = useState([]);
  const [apiError, setApiError] = useState(false);

  // Fetch all products once when the search term changes
  useEffect(() => {
    if (!searchTerm) {
      setProducts([]);
      return;
    }

    HttpHelper(Constants.PRODUCTS_ENDPOINT, "GET")
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error(Constants.API_ERROR);
      })
      .then((data) => {
        setProducts(data);
      })
      .catch(() => {
        setApiError(true);
      });
  }, [searchTerm]);

  const normalizedTerm = searchTerm.toLowerCase();

  // Filter products by name, description, category, or type (partial, case-insensitive)
  const filteredProducts = useMemo(() => {
    if (!normalizedTerm) {
      return [];
    }

    return products.filter((product) => {
      const fields = [
        product.name,
        product.description,
        product.category,
        product.type,
      ];

      return fields.some(
        (value) =>
          typeof value === "string" &&
          value.toLowerCase().includes(normalizedTerm)
      );
    });
  }, [products, normalizedTerm]);

  const hasNoResults =
    !apiError && searchTerm && filteredProducts.length === 0;

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        {apiError && (
          <p className={styles.errMsg} data-testid="errMsg">
            {Constants.API_ERROR}
          </p>
        )}

        <h1 className="ms-5 mt-2 fs-4">Search results</h1>

        {searchTerm && (
          <p className="ms-5 text-muted">
            Results for &quot;{searchTerm}&quot;
          </p>
        )}

        {hasNoResults && (
          <p className="ms-5 mt-3">
            No products matched &quot;{searchTerm}&quot;.
          </p>
        )}

        <div className={styles.app}>
          {filteredProducts.map((product) => (
            <div key={product.id} className={styles.cardWrapper}>
              <ProductCard product={product} showPrice={true} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;
