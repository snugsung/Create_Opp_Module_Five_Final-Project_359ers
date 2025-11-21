import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../product-card/ProductCard";
import styles from "./ProductPage.module.css";
import * as Constants from "../../utils/constants";
import fetchProducts from "./ProductPageService";

/**
 * @name ProductPage
 * @description fetches products from API and displays products as product cards
 * @return component
 */
const ProductPage = () => {
  const { demographic } = useParams();
  const [products, setProducts] = useState([]);
  const [apiError, setApiError] = useState(false);

  // Just fetch all products once; no params
  useEffect(() => {
    fetchProducts(setProducts, setApiError);
  }, []);

  // Filter on the client by department/demographic
  const visibleProducts = demographic
    ? products.filter((product) => {
      const dept =
        (product.department || product.demographic || "").toLowerCase();
      return dept === demographic.toLowerCase();
    })
    : products;

  return (
    <div>
      {apiError && (
        <p className={styles.errMsg} data-testid="errMsg">
          {Constants.API_ERROR}
        </p>
      )}

      {demographic && (
        <h1 className="ms-5 mt-2 fs-4">Search results</h1>
      )}

      <div className={styles.app}>
        {visibleProducts.map((product) => (
          <div key={product.id} className={styles.cardWrapper}>
            <ProductCard product={product} showPrice={true} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
